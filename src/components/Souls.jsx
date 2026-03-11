const characters = [
  {
    id: 'anna',
    character: 'Anna',
    actor: 'Arabella Landry',
    bio: "Hailing from small town Mississippi, Arabella Landry's career as a full-time model has granted her an unconventional lifestyle that she considers her own solo traveling circus show. Double Exposure will be her acting debut. Landry studied acting at the prestigious Stella Adler Academy in NYC.",
  },
  {
    id: 'k',
    character: 'K',
    actor: 'Leo Dong',
    bio: 'Leo Dong is a strategist, poet, and model based out of New York City. A first time actor, he aspires to better understand the internal worlds of others, as well as his own, through acting and storytelling.',
  },
  {
    id: 'zach',
    character: 'Zach',
    actor: 'Zach Wetterqvist',
    bio: null,
  },
  {
    id: 'lauren',
    character: 'Lauren',
    actor: 'Lauren Collins',
    bio: null,
  },
  {
    id: 'cameron',
    character: 'Cameron',
    actor: 'Cameron Andr\u00e9',
    bio: null,
  },
  {
    id: 'celine',
    character: 'Celine',
    actor: 'Lara Knezevic',
    bio: null,
  },
]

export default function Souls() {
  return (
    <section id="souls" className="chapter chapter--souls">
      <div className="souls__heading-wrap">
        <h2 className="souls__heading reveal">The Souls</h2>
      </div>

      {characters.map((char, i) => (
        <div key={char.id}>
          <div
            className={`soul ${char.bio ? 'soul--has-bio' : 'soul--no-bio'}`}
            data-character={char.id}
            data-index={i}
          >
            <div className="soul__backdrop" />
            <div className="soul__portrait" aria-hidden="true">
              <div className="soul__portrait-shape" />
              <div className="soul__portrait-shape" />
            </div>
            <div className="soul__ghost-name" aria-hidden="true">
              {char.character}
            </div>
            <div className="soul__info">
              <p className="soul__character">{char.character}</p>
              <p className="soul__actor">{char.actor}</p>
              {char.bio && <p className="soul__bio">{char.bio}</p>}
            </div>
          </div>
          {i < characters.length - 1 && <div className="soul__divider" />}
        </div>
      ))}
    </section>
  )
}
