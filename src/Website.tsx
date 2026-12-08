import React from 'react';
import './website.css';

const base = import.meta.env.BASE_URL;

const media = {
  prototypeA: `${base}videos/Version-A.mov`,
  prototypeB: `${base}videos/Version-B.mov`,
  prototypeC: `${base}videos/Version-C.mov`,
  demo: `${base}videos/demo.mov`,
  sketches: `${base}images/sketches.jpg`,
  storyboard: `${base}images/storyboard.jpg`
};

function VideoEmbed({ src, title }: { src: string; title: string }) {
  return (
    <div className="video-slot" style={{ aspectRatio: '16 / 9', height: 'auto', overflow: 'hidden' }}>
      {src ? (/\.(mp4|mov|webm)(?:$|\?)/i.test(src) ? (
        <video controls preload="metadata" src={src} aria-label={title} style={{ width: '100%', height: '100%' }} />
      ) : (
        <iframe src={src} title={title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen style={{ width: '100%', height: '100%', border: 0 }} />
      )) : (
        <div className="video-fallback"><span>▶</span><strong>{title}</strong><small>Video coming soon</small></div>
      )}
    </div>
  );
}

export default function Website() {
  return (
    <div className="case-study">

      <nav className="site-nav">
        <a href="#" className="nav-brand">
          <img
            src={`${import.meta.env.BASE_URL}images/cogniverse-logo.png`}
            alt="Cogniverse logo"
            className="nav-logo"
          />
          cogniverse<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#problem">Problem</a>
          <a href="#research">Research</a>
          <a href="#sketches">Sketches</a>
          <a href="#prototypes">Prototypes</a>
          <a href="#design-goals">Design goals</a>
          <a href="#demo">Demo</a>
          <a href="#testing">Testing</a>
        </div>
      </nav>

      <section className="content-section problem-section" id="problem">
        <div className="section-heading">
          <div className="section-kicker">
            <span>01</span> PROBLEM STATEMENT
          </div>

          <h2>Connecting knowledge across LLM conversations.</h2>
        </div>

        <div className="problem-statement">
          <div className="statement-label">THE PROBLEM</div>

          <p>When domain-experts are researching new topics within their knowledge field, they struggle to consolidate what they already know with the fragmented information being outputted from LLM queries across multiple sessions.</p>
          <p>These experts want to step outside of their scope of knowledge while being able to visualize new relationships to their existing mental model and verify LLM outputs in a more effective manner.</p>
          <div className="statement-solution">
            <span>OUR SOLUTION</span>
            Cogniverse uses LLMs to automatically analyze text and build a web of connections across different chat sessions, providing an interactive platform where users can change, edit, or reorganize those connections themselves.
          </div>
        </div>

      </section>

      <section className="content-section research-section" id="research">
        <div className="section-heading">
          <div className="section-kicker"><span>02</span> USER RESEARCH</div>
          <h2>Understanding how experts learn with AI.</h2>
          <p>We conducted semi-structured interviews about how domain experts use LLMs, manage context across sessions, organize information, and verify AI-generated outputs.</p>
        </div>
        <div className="research-method">
          <div><span className="small-label">10 USER INTERVIEWS</span><h3>Who we talked to</h3><p>Two software engineers, a principal engineer, a graduate student, a clinical psychology researcher, a member of technical staff, a psychology researcher, a QA professional, a GPU researcher, and an ML researcher.</p></div>
          <div><span className="small-label">EXPERT CONSULTATION</span><h3>Claude Ambassador</h3><p>A designer trained by Anthropic engineers provided insights into usability, graph scalability, and the potential friction of introducing a concept graph into an AI interface.</p></div>
        </div>
        <div className="quotes-heading"><h3>What we learned</h3></div>
        <div className="finding-grid">
          <div className="finding-card"><span>01</span><h3>Fragmented context</h3><p>Users repeatedly provide project context across conversations, re-upload papers, or search through past chats using CMD+F.</p></div>
          <div className="finding-card"><span>02</span><h3>Information overload</h3><p>Long, dense LLM outputs are difficult to organize. One software engineer used Google Sheets to manage the information.</p></div>
          <div className="finding-card"><span>03</span><h3>Verification and control</h3><p>Experts rely on their own domain knowledge, external resources, and testing to verify AI outputs. They want AI to suggest connections while retaining control over the graph.</p></div>
          <div className="finding-card"><span>04</span><h3>A broken assumption</h3><p>Not all domain experts use LLMs for learning. The clinical psychology researcher preferred reading research papers herself and using Google Scholar.</p></div>
        </div>
        <div className="quotes-heading"><h3>Participant perspectives</h3></div>
        <div className="quote-grid">
          <blockquote className="quote-card"><div className="quote-mark">“</div><p>But if you open the new chat window, and then you start again the discussion, or asking the same question, it doesn't get to that detail, or it doesn't correlate to that topic. So you… again, you have to basically provide all that information.</p><footer>SOFTWARE ENGINEER</footer></blockquote>
          <blockquote className="quote-card"><div className="quote-mark">“</div><p>if it’s within my domain, that’s where mostly I do [my work], my domain knowledge helps me, [for example] LLM’s output was not efficient, and by just my domain I could understand it’s not efficient … so I prompted it again and made it do the way I believed was the most efficient way to achieve it.</p><footer>PRINCIPAL ENGINEER</footer></blockquote>
          <blockquote className="quote-card"><div className="quote-mark">“</div><p>Once you get into really high technical stuff, how is [AI] supposed to know? … That is requiring it to make a bunch of connections that make sense to me as someone who is seeking a certain output but … AI doesn’t know what connections to make</p><footer>GRAD STUDENT</footer></blockquote>
        </div>
        <div className="research-insight"><span>KEY INSIGHT</span><p>Users need a way to consolidate knowledge across sessions, visualize new relationships, and verify and edit AI-generated connections themselves.</p></div>
      </section>

      <section className="content-section sketches-section" id="sketches">
        <div className="section-heading">
          <div className="section-kicker">
            <span>03</span> SKETCHES & STORYBOARDS
          </div>

          <h2>Exploring how users organize and connect ideas.</h2>

          <p>
            We used sketches, storyboards, and paper prototypes
            to explore how users naturally organize concepts,
            group related information, and visualize relationships
            within a knowledge graph.
          </p>
        </div>

        <div className="media-grid">
          <div>
            {media.sketches ? <img className="image-slot" src={media.sketches} alt="Initial design sketches" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} /> : (
              <div className="image-slot image-missing">
              <div className="image-fallback">
                <span>＋</span>
                <strong>Add sketch photos or scans</strong>
                <small>Replace with your original sketches</small>
              </div>
            </div>
            )}
            <h3>Sketches & Paper Prototypes</h3>
            <p>
              We explored how users naturally arrange nodes and group
              related concepts by giving them nodes belonging to three
              separate topics and observing how they organized them.
            </p>
          </div>

          <div>
            {media.storyboard ? <img className="image-slot" src={media.storyboard} alt="Project storyboards" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} /> : (
              <div className="image-slot image-missing">
              <div className="image-fallback">
                <span>＋</span>
                <strong>Add storyboard images</strong>
                <small>Replace with your original storyboards</small>
              </div>
            </div>
            )}
            <h3>Storyboards</h3>
            <p>
              Visualizing how users interact with Cogniverse to explore
              new topics and connect information across chat sessions.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section prototypes-section" id="prototypes">
        <div className="section-heading">
          <div className="section-kicker">
            <span>04</span> PARALLEL PROTOTYPES
          </div>

          <h2>Three different approaches to editing connections.</h2>

          <p>
            We chose to parallel prototype how users review
            and fix connections (edges) the LLM creates
            between concepts in the graph.
          </p>
        </div>

        <div className="prototype-context">
          <div>
            <h3>What are we exploring?</h3>
          </div>
          <p>
            Editing the graph was a pain point in our cognitive walkthroughs. Participants struggled to delete connections hidden inside a multi-button workflow, and one could not locate a newly added connection. We explored where and how users should review, edit, delete, and create connections, and whether AI-generated edges should require approval.
          </p>
        </div>

        <div className="prototype-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1rem' }}>

          <article className="prototype-card">
            <div className="prototype-topline">
              <span>VERSION A · CHOSEN</span>
              <span>DIRECT MANIPULATION</span>
            </div>

            <div className="prototype-letter">A</div>
            <h3>Direct manipulation on the canvas</h3>

            <p className="prototype-description">
              Hovering over an edge highlights it and shows
              a small inline toolbar with delete, relabel,
              and show source. Users can select and edit
              the connection at any point in time.
            </p>

            <div className="assumption">
              <span>ASSUMPTION CHALLENGED</span>
              <p>
                Editing a connection needs a separate step,
                like opening a panel or menu, instead of
                happening on the edge itself.
              </p>
            </div>

            <VideoEmbed src={media.prototypeA} title="Prototype A walkthrough" />
          </article>

          <article className="prototype-card">
            <div className="prototype-topline">
              <span>VERSION B</span>
              <span>REVIEW QUEUE</span>
            </div>

            <div className="prototype-letter">B</div>
            <h3>Review Queue</h3>

            <p className="prototype-description">
              New AI-generated connections appear as dashed
              "suggested" edges and are listed in a "review
              connections" panel. Each item shows accept,
              reject, and edit buttons. A connection only
              becomes a solid edge once a user accepts it,
              and users can accept or reject several at once.
            </p>

            <div className="assumption">
              <span>ASSUMPTION CHALLENGED</span>
              <p>
                AI connections should be added automatically
                and trusted by default, and that users need
                to find an edge in the graph to fix it.
              </p>
            </div>

            <VideoEmbed src={media.prototypeB} title="Prototype B walkthrough" />
          </article>

          <article className="prototype-card">
            <div className="prototype-topline">
              <span>VERSION C</span>
              <span>CONVERSATIONAL EDITING</span>
            </div>

            <div className="prototype-letter">C</div>
            <h3>Fix it in the conversation</h3>

            <p className="prototype-description">
              Users correct the graph by typing to the
              assistant, for example "fix the graph to connect
              X to Y in Z way". The assistant says which
              connection it changed, and the change shows
              up in the graph with a highlight.
            </p>

            <div className="assumption">
              <span>ASSUMPTION CHALLENGED</span>
              <p>
                The graph is where users should do this work.
                Users are already in the chat, so we tested
                whether editing the graph should feel part
                of the conversation instead of a separate task.
              </p>
            </div>

            <VideoEmbed src={media.prototypeC} title="Prototype C walkthrough" />
          </article>

        </div>

        <div className="chosen-prototype">
          <span className="small-label">OUR CHOSEN PROTOTYPE</span>
          <h3>Version A — Direct manipulation on the canvas</h3>
          <p>
            We chose Version A and built it into our system. Deleting a connection takes one hover and one click instead of a hidden multi-button workflow. Version B required extra manual approval steps, while Version C required users to type concept names and introduced the risk of hallucinations.
          </p>
          <p>Comparing the versions taught us that the immediate problem was finding the controls rather than how much the user trusts the AI output. Reducing the number of steps made direct manipulation the best fit for this task.</p>
          {/* TODO: Add actual observations and comments from at least two prototype reviewers. */}
        </div>
      </section>

      <section className="content-section research-section" id="design-goals">
        <div className="section-heading">
          <div className="section-kicker">
            <span>05</span> DESIGN GOALS & FINAL SYSTEM
          </div>

          <h2>Turning our design goals into a working system.</h2>

          <p>
            Our final system aims to give users more control
            over their knowledge graph and make it easier
            to understand and manage connections.
          </p>
        </div>

        <div className="finding-grid">
          <div className="finding-card"><span>GOAL 01</span><h3>Reduce manual organization</h3><p><strong>Design decision:</strong> Build the graph automatically, next to the chat, as the user chats.</p><p><strong>Alternative rejected:</strong> A separate graph view or manual mapping.</p><p><strong>Why:</strong> Manual mapping would bring back the friction of copying LLM output into Google Sheets. Putting the graph side by side keeps it tied to the conversations it came from.</p></div>
          <div className="finding-card"><span>GOAL 02</span><h3>Connect knowledge across sessions</h3><p><strong>Design decision:</strong> One shared graph across all chat sessions.</p><p><strong>Alternative rejected:</strong> A separate graph for each chat.</p><p><strong>Why:</strong> Separate graphs would reproduce the fragmentation users described. The intended design links new answers to concepts from earlier sessions and records which sessions mention each concept.</p></div>
          <div className="finding-card"><span>GOAL 03</span><h3>Support verification</h3><p><strong>Design decision:</strong> Every concept keeps a link back to the message it came from.</p><p><strong>Alternative rejected:</strong> Show only an AI-written summary.</p><p><strong>Why:</strong> A summary alone is one more unverified AI claim. A “show in chat” link is intended to let users check the original message in one click.</p></div>
          <div className="finding-card"><span>GOAL 04</span><h3>Give users control</h3><p><strong>In the final system:</strong> We implemented Version A, allowing users to edit connections directly on the graph.</p><p><strong>Alternative rejected:</strong> Mandatory review queues and conversational editing.</p><p><strong>Why:</strong> Direct manipulation addresses the discoverability problem identified in our walkthroughs.</p></div>
        </div>
        <div className="research-insight">
          <span>WHAT COULD BE IMPROVED?</span>
          <p>
            Future iterations could give users more flexibility in shaping their knowledge graphs, allowing them to create, move, merge, and group nodes in addition to editing connections. This would give users greater control over how their knowledge is organized and allow the graph to better reflect their own mental models.
          </p>
        </div>

      </section>

      <section className="content-section sketches-section" id="demo">
        <div className="section-heading">
          <div className="section-kicker">
            <span>06</span> FINAL SYSTEM DEMONSTRATION
          </div>

          <h2>Seeing Cogniverse in action.</h2>

          <p>
            A demonstration showing our core usage
            scenarios and how users interact with the
            knowledge graph.
          </p>
        </div>

        <VideoEmbed src={media.demo} title="Cogniverse core scenario — approximately two minutes" />
        <p className="media-note">Core scenario: exploring a new topic, connecting it to knowledge from previous chats, and reviewing or correcting AI-generated connections.</p>

      </section>

      <section className="content-section research-section" id="testing">
        <div className="section-heading">
          <div className="section-kicker">
            <span>07</span> USABILITY TESTING & NEXT STEPS
          </div>

          <h2>What worked, what didn't, and what comes next.</h2>

          <p>
            Across four cognitive walkthroughs, we identified recurring frustrations around graph interaction, navigation, and interface clarity that informed our design improvements and future iterations.
          </p>
        </div>

        <div className="quotes-heading">
          <h3>Key frustrations & usability issues</h3>
        </div>

        <div className="finding-grid">
          <div className="finding-card">
            <span>01</span>
            <h3>Unclear interaction patterns</h3>
            <p>Users struggled to discover how to edit or delete connections, and some interface elements looked interactive when they weren't.</p>
          </div>

          <div className="finding-card">
            <span>02</span>
            <h3>Limited graph visibility</h3>
            <p>Users couldn't easily see the full graph or locate newly created connections, making it difficult to understand how concepts related.</p>
          </div>

          <div className="finding-card">
            <span>03</span>
            <h3>Limited graph manipulation</h3>
            <p>Users wanted more flexibility in interacting with and organizing the graph, rather than relying on predefined AI-generated structures.</p>
          </div>

          <div className="finding-card">
            <span>04</span>
            <h3>Unclear system feedback</h3>
            <p>Users weren't always sure when the LLM was generating a response or when they could interact with the chat again.</p>
          </div>
        </div>
        <div className="quotes-heading">
          <h3>What we changed and what comes next</h3>
        </div>

        <div className="finding-grid">
          <div className="finding-card">
            <span>IMPLEMENTED</span>
            <h3>More intuitive edge editing</h3>
            <p>Introduced direct manipulation on the canvas, making it easier for users to discover and edit connections.</p>
          </div>

          <div className="finding-card">
            <span>PLANNED</span>
            <h3>More flexible graph creation</h3>
            <p>Allow users to create, move, merge, and group nodes to organize knowledge in ways that reflect their own mental models.</p>
          </div>

          <div className="finding-card">
            <span>PLANNED</span>
            <h3>Improve graph navigation</h3>
            <p>Support horizontal and vertical graph expansion, making it easier to explore larger graphs and locate connections.</p>
          </div>

          <div className="finding-card">
            <span>PLANNED</span>
            <h3>Clearer interface feedback</h3>
            <p>Better distinguish interactive elements from static content and communicate when the LLM is generating a response.</p>
          </div>
        </div>
        <div className="research-insight"><span>NEXT STEPS</span><p>Test the revised system with users to see whether they can locate, create, and delete connections more easily, and navigate larger graphs without losing context.</p></div>
        {/* TODO: Add final-system usability test findings if separate tests were conducted. */}

      </section>

      <footer className="site-footer">
        <div className="nav-brand">
          <img
            src={`${import.meta.env.BASE_URL}images/cogniverse-logo.png`}
            alt="Cogniverse logo"
            className="nav-logo"
          />
          cogniverse<span>.</span>
        </div>
        <p>CONNECTED IDEAS. CLEARER THINKING.</p>
        <a href="#">Back to top ↑</a>
      </footer>

    </div>
  );
}