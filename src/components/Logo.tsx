function Logo() {
  return (
    <a href="#top" aria-label="Imane, back to top" className="flex items-center gap-2 no-underline">
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full border-[3px] border-ink bg-red-block font-display text-xl text-[#FAE3AC]"
      >
        M
      </span>
      <span className="font-display text-xl font-bold tracking-wider text-ink">Manie</span>
    </a>
  )
}

export default Logo
