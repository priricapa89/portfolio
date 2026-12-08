/** Command line: type a code, press Enter. "/" focuses it from anywhere on the page. */
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";
import { resolveCommand, suggestCommands, type Command } from "../data/commands";

export function CommandBar() {
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(-1);
  const [error, setError] = useState("");
  const options = open ? suggestCommands(text) : [];

  useEffect(() => {
    const focus = (e: globalThis.KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", focus);
    return () => window.removeEventListener("keydown", focus);
  }, []);

  const run = (command: Command) => {
    setText("");
    setOpen(false);
    setPicked(-1);
    setError("");
    input.current?.blur();
    navigate(command.to);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const command = options[picked] ?? resolveCommand(text) ?? suggestCommands(text)[0];
    if (command) run(command);
    else if (text.trim()) setError(`UNKNOWN COMMAND: ${text.trim().toUpperCase()}`);
  };

  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (options.length) setPicked((p) => (p + (e.key === "ArrowDown" ? 1 : options.length) + (p < 0 && e.key === "ArrowUp" ? 1 : 0)) % options.length);
    } else if (e.key === "Escape") {
      setText("");
      setOpen(false);
      setError("");
      input.current?.blur();
    }
  };

  return (
    <form className="pcx-cmd" onSubmit={submit} role="search">
      <input
        ref={input}
        value={text}
        onChange={(e) => { setText(e.target.value); setOpen(true); setPicked(-1); setError(""); }}
        onKeyDown={keys}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        placeholder="TYPE A CODE: 10Y, CPI, RISK, PC-001"
        aria-label="Command line"
        role="combobox"
        aria-expanded={options.length > 0}
        aria-controls="pcx-cmd-list"
        aria-activedescendant={picked >= 0 ? `pcx-cmd-${picked}` : undefined}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
      />
      <button type="submit">GO</button>
      <ul id="pcx-cmd-list" role="listbox" hidden={options.length === 0}>
        {options.map((c, i) => (
          <li
            key={c.code}
            id={`pcx-cmd-${i}`}
            role="option"
            aria-selected={i === picked}
            // Runs before the input's blur closes the list.
            onMouseDown={(e) => { e.preventDefault(); run(c); }}
          >
            <b>{c.code}</b>
            <span>{c.label}</span>
          </li>
        ))}
      </ul>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

/** New York time. Rendered only in the browser so server and client agree. */
export function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="pcx-clock">
      {now ? now.toLocaleTimeString("en-US", { timeZone: "America/New_York", hour12: false }) : "--:--:--"} NY
    </span>
  );
}
