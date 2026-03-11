export default function Story() {
  return (
    <section id="story" className="chapter chapter--story">
      <div className="story__letterbox story__letterbox--top" />

      <div className="story__frame">
        <div className="story__heading-wrap">
          <h2 className="story__heading reveal">The Story</h2>
        </div>

        {/* PULL QUOTE */}
        <div className="story__pullquote">
          <p className="reveal">
            In New York City, six souls drift through each other's orbits: a model
            fleeing heartbreak meets a suicidal writer without status. A photographer
            chasing permanence. And elsewhere, a wandering traveler awakens a dutiful
            worker into a dreamscape where time feels irrelevant.
          </p>
        </div>

        {/* THE REFRAIN */}
        <div className="story__refrain-wrap">
          <p className="story__refrain reveal">Some people find one another.</p>
        </div>
        <div className="story__refrain-wrap">
          <p className="story__refrain story__refrain--fade reveal">Some never do.</p>
        </div>
        <div className="story__refrain-wrap">
          <p className="story__refrain story__refrain--final reveal">
            And some aren't meant to stay.
          </p>
        </div>

        <div className="story__breath" />

        {/* PROSE */}
        <div className="story__prose">
          <p className="reveal">
            The film opens on a cold night with Anna, heartbroken, riding alone in the
            backseat of a taxi, her face partially erased by wind and motion as she
            leans out the window. For a brief moment in a neighboring taxi on the
            highway, Zach, in awe of the most beautiful image he has never seen, raises
            his camera and photographs Anna. The vehicles separate, their paths
            diverging before they ever meet.
          </p>
          <p className="reveal">
            Zach navigates the city's photography scene where he encounters Lauren, an
            incisive and skeptical thinker who believes that no meaningful image can be
            made without truly knowing one's subject. As Zach grows fond of Lauren,
            their relationship develops, challenging each other, questioning intimacy
            and authorship.
          </p>
          <p className="reveal">
            Meanwhile, Anna drifts through the city at night and meets K, an
            intoxicated writer quietly planning his own death. Their connection is
            immediate but restrained. They tell each other stories they've never shared
            with another, each conversation disarmingly open, as if speaking honestly
            has become more intimate than sex ever could be.
          </p>
          <p className="reveal">
            Anna leaves New York and accidentally drops a belonging of someone once
            close to her. It is picked up by Cameron, a free-spirited wanderer. Later,
            he bumps into Celine, a dutiful worker who fulfilled her parents'
            expectations of pursuing a lucrative, yet hollow career. Skeptical but
            curious, she follows Cameron into a dreamscape, exploring forgotten corners
            of New York City that feel untethered from the present.
          </p>
        </div>

        {/* THE CLOCK LINE - special treatment */}
        <div className="story__pullquote">
          <p className="story__clock-line reveal" id="clock-line">
            They eventually come across a clock on a beach, where they find K.
          </p>
        </div>
      </div>

      <div className="story__letterbox story__letterbox--bottom" />
    </section>
  )
}
