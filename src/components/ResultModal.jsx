export function ResultModal({ result, targetTime }) {
  return (
    <dialog className="result modal" open>
      <h2>You {result}</h2>
      <p>The target time was {targetTime} seconds.</p>
      <p>
        You stopped the timer with <strong>X seconds left.</strong>
      </p>
      <form method="dialog" action="">
        <button>Close</button>
      </form>
    </dialog>
  );
}
