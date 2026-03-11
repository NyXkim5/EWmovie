const members = [
  {
    name: 'Kevin Le',
    role: 'Producer',
    bio: 'Kevin is a producer and entrepreneur based in New York City. He produced acclaimed works with Martial Club, including Dance of the Drunken Gods and Shaolin Avengers. He was previously a Managing Director at Galoi Capital and holds a degree in Mathematics from USC.',
  },
  {
    name: 'Ethan Nguyen',
    role: 'Line Producer',
    bio: 'Ethan is from Texas. He enjoys film, jazz music, and photography. He is currently an Associate Portfolio Manager for a Transportation Portfolio managing financing transactions between $30M\u2013$100M. He holds a degree in Finance from the University of North Texas.',
  },
  {
    name: 'Donghyun Kim',
    role: 'Producer / AD',
    bio: 'Donghyun was born in Seoul and lives in New York City. He is passionate about photography, music, and literature. He currently manages data/ML product strategy for a large financial institution. He holds a degree in MIS from the University of Texas at Austin.',
  },
]

export default function Team() {
  return (
    <section id="team" className="chapter chapter--team">
      <h2 className="team__heading reveal">The Team</h2>
      <div className="team__grid">
        {members.map((member) => (
          <div key={member.name} className="team__member reveal">
            <p className="team__name">{member.name}</p>
            <p className="team__role">{member.role}</p>
            <p className="team__bio">{member.bio}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
