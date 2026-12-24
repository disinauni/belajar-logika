/** Ringkasan keadaan peraga untuk pembaca layar (aria-live), tidak tampil. */
export function LiveRingkas({ teks }: { readonly teks: string }) {
  return (
    <p aria-live="polite" data-ringkas className="sr-only">
      {teks}
    </p>
  )
}
