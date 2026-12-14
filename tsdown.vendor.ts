import type { UserConfig } from 'tsdown'

type OutputOptions = Exclude<
  UserConfig['outputOptions'],
  // biome-ignore lint/complexity/noBannedTypes: narrowing the union
  Function | undefined
>

/**
 * `unbundle` mirrors module paths, so inlined dependencies would land in
 * `dist/node_modules/…`, which npm never packs. Emit them under
 * `dist/vendor/…` instead.
 */
export const vendorOutputOptions: UserConfig['outputOptions'] = (options) => ({
  ...options,
  entryFileNames: vendorPath(options.entryFileNames),
})

function vendorPath(
  fileNames: OutputOptions['entryFileNames'],
): OutputOptions['entryFileNames'] {
  return (chunk) => {
    const fileName =
      typeof fileNames === 'function' ? fileNames(chunk) : (fileNames ?? '')
    const vendorName = chunk.name.replace(/^.*node_modules\//, 'vendor/')
    // Keep templates for project files: the declaration plugin removes its
    // synthetic `.d` suffix when it renders [name]. Vendor paths are rendered
    // here, so remove that suffix only when the template already declares it.
    if (vendorName === chunk.name) return fileName
    const name = /\.d\.[cm]?ts$/.test(fileName)
      ? vendorName.replace(/\.d$/, '')
      : vendorName
    return fileName.replace('[name]', name)
  }
}
