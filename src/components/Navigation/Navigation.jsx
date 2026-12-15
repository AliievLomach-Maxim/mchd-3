const Navigation = ({ page, onPrev, onNext, maxPages }) => {
  const isPrevDisabled = page === 1
  const isNextDisabled = page === maxPages - 1
  return (
    <>
      <button disabled={isPrevDisabled} onClick={onPrev}>
        Prev
      </button>
      <p>
        {page}/{maxPages}
      </p>
      <button disabled={isNextDisabled} onClick={onNext}>
        Next
      </button>
    </>
  )
}

export default Navigation
