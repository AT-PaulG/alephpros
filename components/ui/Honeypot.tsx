/** Spam trap: people never see this field; the form routes drop any request that fills it. */
export function Honeypot() {
  return (
    <input
      type="text"
      name="hp_extra"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="hidden"
    />
  );
}
