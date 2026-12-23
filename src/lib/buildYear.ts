/** Cached so pages stay static; refreshed whenever the cache revalidates. */
export async function getBuildYear() {
  "use cache";
  return new Date().getFullYear();
}
