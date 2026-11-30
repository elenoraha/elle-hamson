import { useState } from "react";

const bank: Record<string, string[]> = {
  a: ["amber", "apple", "atlas"],
  b: ["bridge", "ballot", "bison"],
  c: ["cedar", "civic", "cloud"],
  d: ["delta", "drift", "daisy"],
  e: ["ember", "eagle", "extra"],
  f: ["flint", "field", "frost"],
  g: ["grove", "grain", "glass"],
  h: ["harbor", "honey", "heron"],
  i: ["ivory", "index", "inlet"],
  j: ["jelly", "joust", "jumbo"],
  k: ["kayak", "kiosk", "knoll"],
  l: ["lunar", "latch", "lemon"],
  m: ["maple", "miner", "mossy"],
  n: ["north", "noble", "nylon"],
  o: ["orbit", "olive", "otter"],
  p: ["prism", "pilot", "pearl"],
  q: ["quilt", "queen", "quail"],
  r: ["river", "robin", "ridge"],
  s: ["stone", "solar", "sprig"],
  t: ["tiger", "trail", "torch"],
  u: ["umbra", "ultra", "unity"],
  v: ["vivid", "voter", "vapor"],
  w: ["water", "whale", "woven"],
  x: ["xenon", "xylem"],
  y: ["yacht", "youth", "yodel"],
  z: ["zebra", "zesty", "zonal"],
};

function lastLetter(word: string) {
  return word.at(-1)?.toLowerCase() ?? "";
}

export function WordChainDemo() {
  const [chain, setChain] = useState<string[]>(["civic"]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const needed = lastLetter(chain[chain.length - 1]);

  function add(raw: string) {
    const word = raw.trim().toLowerCase();
    if (!/^[a-z]{3,}$/.test(word)) {
      setError("Use letters only, at least three.");
      return;
    }
    if (word[0] !== needed) {
      setError(`Start with “${needed}”.`);
      return;
    }
    if (chain.includes(word)) {
      setError("That word is already in the chain.");
      return;
    }
    setChain([...chain, word]);
    setDraft("");
    setError("");
  }

  function pass() {
    const options = (bank[needed] ?? []).filter((word) => !chain.includes(word));
    if (!options.length) {
      setError("No pass left for that letter. Add your own.");
      return;
    }
    add(options[chain.length % options.length]);
  }

  return (
    <div className="chain">
      <p className="demo-kicker">Longest chain wins</p>
      <ol className="chain-list" aria-label="Word chain">
        {chain.map((word, index) => (
          <li key={`${word}-${index}`}>
            {word.slice(0, -1)}
            <mark>{word.slice(-1)}</mark>
          </li>
        ))}
      </ol>
      <p className="chain-score">
        {chain.length} {chain.length === 1 ? "word" : "words"} · next letter{" "}
        <strong>{needed}</strong>
      </p>
      <form
        className="chain-form"
        onSubmit={(event) => {
          event.preventDefault();
          add(draft);
        }}
      >
        <label>
          Add a word
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </label>
        <button type="submit">Add</button>
        <button type="button" className="ghost" onClick={pass}>
          Pass
        </button>
        <button
          type="button"
          className="ghost"
          onClick={() => {
            setChain(["civic"]);
            setDraft("");
            setError("");
          }}
        >
          Reset
        </button>
      </form>
      <p className="reg-error" role="alert">
        {error}
      </p>
    </div>
  );
}
