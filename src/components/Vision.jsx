const references = [
  'Cold War (2019), Pawel Pawlikowski',
  'Hiroshima Mon Amour (1959), Alain Resnais',
  'Summer Palace (2006), Lou Ye',
  'The Double Life of V\u00e9ronique (1991), Krzysztof Kie\u015blowski',
  'The Cloud in Her Room (2020), Zhen Lu Xinyuan',
  'Wheel of Ashes (1968), Peter Emmanuel Goldman',
  'The Man Who Sleeps (1974), Bernard Queysanne',
  'The Mother and the Whore (1973), Jean Eustache',
  'Happy Together (1997), Wong Kar-Wai',
  'Regular Lovers (2005), Philippe Garrel',
  'The Days Between (2001), Maria Speth',
]

export default function Vision() {
  return (
    <section id="vision" className="chapter chapter--vision">
      <div className="vision__director">
        <div className="vision__portrait">
          <div className="vision__portrait-inner" />
        </div>
        <div className="vision__content">
          <h2 className="vision__heading reveal">The Vision</h2>
          <p className="vision__subtitle reveal">Directed &amp; Written by Yishen Wang</p>
          <p className="reveal">
            Yishen Wang, born in Guangzhou, China, grew up in Houston, Texas before
            moving to New York. He found his passion in cinema, inspired by the likes
            of Antonioni, Tarkovsky, Lou Ye, Wong Kar-Wai, and many other great
            directors.
          </p>
          <p className="reveal">
            His body of work spans a wide range in the music industry, from
            collaborations with iconic American singer and author Patti Smith, to Grammy
            Award-winning songwriter Jesse Harris, and emerging musician Love Spells. He
            wrote and directed his first narrative short film{' '}
            <em>Did You Know There Was a Clock on the Beach?</em>
          </p>
          <p className="reveal">
            Wang is a filmmaker drawn to the romanticization of the mundane and intense
            yet transient affairs, where beauty is found in the ephemeral. With a deep
            affinity for melancholia, he crafts intimate and emotionally resonating
            images that linger like a half-remembered dream.
          </p>
          <p className="reveal">
            In his search for himself, he manages to bring many souls to accompany his
            journey to create art. Double Exposure is a sentimental project that
            reflects every aspect of Wang himself and those around him.
          </p>
        </div>
      </div>

      {/* MOOD BOARD - horizontal scroll strip */}
      <div className="vision__moodboard">
        <p className="vision__moodboard-label reveal">Film Mood Board</p>
        <ul className="vision__references-track" id="moodboard-track">
          {references.map((ref, i) => (
            <li key={i}>{ref}</li>
          ))}
          {/* Duplicate for seamless feel */}
          <li className="vision__ref-sep" aria-hidden="true">&middot;</li>
          {references.map((ref, i) => (
            <li key={`dup-${i}`} aria-hidden="true">{ref}</li>
          ))}
        </ul>
      </div>

      <div className="vision__goal">
        <p className="reveal">
          Our goal is to bring together a community of artists with a common goal in
          mind, to leave a mark on the place in which we live and we will die. The film
          will be shot in the vision of Yishen Wang and executed by the hands of sixteen
          different cinematographers. The multitude of cinematographers contributes to
          the fragmented yet diverse visions of existence which is to be portrayed in
          Double Exposure.
        </p>
      </div>
    </section>
  )
}
