export default function QuestionsToAskCard({
  questions,
  onSelect,
  disabled = false,
}: {
  questions: string[];
  onSelect?: (question: string) => void;
  disabled?: boolean;
}) {
  if (questions.length === 0) return null;

  return (
    <section
      aria-label="Suggested next questions"
      className="chat-followups rounded-2xl border border-accent/60 bg-white/70 p-3"
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="chat-followups-heading text-sm font-semibold text-darkgray">
          Suggested next questions
        </h3>
        <span className="chat-followups-hint text-[0.6875rem] text-muted">Choose one to add to your message</span>
      </div>
      <div
        aria-label="Choose a suggested next question"
        className="common-questions-scroller flex gap-2 overflow-x-auto pb-1.5"
        role="region"
        tabIndex={0}
      >
        {questions.map((question) => (
          <button
            key={question}
            type="button"
            disabled={disabled}
            onClick={() => onSelect?.(question)}
            className="chat-followup-button shrink-0 snap-start rounded-full border border-uwred/25 bg-uwred/[0.03] px-3 py-1.5 text-left text-xs font-semibold text-darkgray transition hover:border-uwred hover:bg-uwred hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-uwred focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {question}
          </button>
        ))}
      </div>
    </section>
  );
}
