export async function resolve(specifier, context, nextResolve) {
  if (specifier === './pairs' && context.parentURL?.endsWith('/lib/market/venues.ts')) {
    return nextResolve('./pairs.ts', context)
  }
  return nextResolve(specifier, context)
}
