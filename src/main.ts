import './style.css'

const navItems = [
  ['about', '01. About'],
  ['experience', '02. Experience'],
  ['projects', '03. Projects'],
  ['skills', '04. Skills'],
  ['education', '05. Education'],
  ['interests', '06. Interests'],
  ['gallery', '07. Gallery'],
  ['contact', '08. Contact'],
]

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <header class="site-header" id="top">
    <a class="brand" href="#top" aria-label="Bhagyashree Barde - back to top">BB</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
      <span class="sr-only">Toggle navigation</span><span aria-hidden="true">☰</span>
    </button>
    <nav id="primary-nav" class="primary-nav" aria-label="Primary navigation">
      ${navItems.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}
    </nav>
  </header>

  <main>
    <section class="hero-section" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">Hi, I am</p>
        <h1 id="hero-title">Bhagyashree<br />Barde</h1>
        <p class="hero-role">Associate III — Data Science</p>
        <p class="location">Pune, India</p>
        <blockquote>Learn steadily, work thoughtfully, and build with curiosity.</blockquote>
        <div class="hero-actions">
          <a class="primary-link" href="#projects">View Projects</a>
          <a class="text-link" href="mailto:bhagyashree.b0112@gmail.com">Email me</a>
        </div>
      </div>
      <figure class="hero-media">
        <img src="/images/portrait-crop.jpg" alt="Bhagyashree Barde in a focused head-and-shoulders portrait" width="1850" height="1850" />
      </figure>
    </section>

    <section class="section" id="about" aria-labelledby="about-title">
      <div class="section-heading"><span>01.</span><h2 id="about-title">About</h2></div>
      <div class="section-content about-grid">
        <p class="lead">I am a data scientist with 5.4 years of experience specializing in Data Science and Generative AI.</p>
        <p>I work across predictive modelling, machine learning, deep learning, LLM applications, prompt engineering, and retrieval-augmented generation. I enjoy turning complex documents and enterprise data into reliable, intelligent tools that reduce manual work and improve decision-making.</p>
      </div>
    </section>

    <section class="section" id="experience" aria-labelledby="experience-title">
      <div class="section-heading"><span>02.</span><h2 id="experience-title">Experience</h2></div>
      <div class="section-content timeline">
        <article class="timeline-item">
          <div><h3>Associate III — Data Science</h3><p class="org">UST Global</p></div>
          <div><p class="date">December 2024 – Present</p><p>Pune, India</p></div>
          <ul><li>Built intelligent LLM and RAG pipelines for automated column-definition generation.</li><li>Developed ReAct agents for web research, extraction, and Terms &amp; Conditions evaluation.</li><li>Applied NLP, hierarchical clustering, XGBoost, and Random Forest to mining accident root-cause analysis.</li></ul>
        </article>
        <article class="timeline-item">
          <div><h3>Data Scientist</h3><p class="org">GS Lab</p></div>
          <div><p class="date">April 2023 – December 2024</p><p>Pune, India</p></div>
          <p>Developed data science solutions across predictive modelling and natural language processing, with a focus on useful business outcomes.</p>
        </article>
        <article class="timeline-item">
          <div><h3>Data Scientist</h3><p class="org">Mphasis</p></div>
          <div><p class="date">March 2021 – April 2023</p><p>India</p></div>
          <ul><li>Improved data quality through cleaning, EDA, feature engineering, and outlier detection.</li><li>Applied classification, clustering, regression, cross-validation, and hyperparameter tuning.</li></ul>
        </article>
      </div>
    </section>

    <section class="section" id="projects" aria-labelledby="projects-title">
      <div class="section-heading"><span>03.</span><h2 id="projects-title">Projects</h2></div>
      <div class="section-content project-grid">
        <article class="project-card"><p class="project-type">GENERATIVE AI</p><h3>Intelligent Column Definition Generator</h3><p>Built an end-to-end pipeline that reads PDF and spreadsheet data, retrieves context with RAG, and generates accurate column definitions with GPT-4.1-mini.</p><p>Added LLM-as-Judge evaluation and reflection, improving definition accuracy from 80% to 100% in the POC.</p><ul class="tags"><li>Python</li><li>LangChain</li><li>RAG</li><li>GPT-4.1-mini</li><li>AWS S3</li></ul></article>
        <article class="project-card"><p class="project-type">AGENTIC AI</p><h3>ReAct Web Scraping Agent</h3><p>Created an agent-driven workflow that assessed 15+ websites, extracted eligible data points, and stored large-scale results in AWS S3 using Boto3.</p><p>Reduced manual intervention by 90% through LLM-based eligibility evaluation and automated extraction.</p><ul class="tags"><li>ReAct Agents</li><li>LLMs</li><li>Web Scraping</li><li>Boto3</li><li>AWS S3</li></ul></article>
        <article class="project-card"><p class="project-type">MACHINE LEARNING · NLP</p><h3>Mining Accident Root Cause Analysis</h3><p>Built an NLP pipeline for EDA, preprocessing, Word2Vec feature engineering, key-phrase extraction, and hierarchical clustering.</p><p>Compared XGBoost and Random Forest, achieving an F1 score of 88% for the strongest model.</p><ul class="tags"><li>Python</li><li>NLP</li><li>XGBoost</li><li>Random Forest</li><li>Clustering</li></ul></article>
      </div>
    </section>

    <section class="section" id="skills" aria-labelledby="skills-title">
      <div class="section-heading"><span>04.</span><h2 id="skills-title">Technical Skills</h2></div>
      <div class="section-content skill-grid">
        <article><h3>Generative AI</h3><p>LangChain, LLMs, RAG, embeddings, vector databases, ChromaDB, FAISS, prompt engineering, fine-tuning, LangGraph, LlamaIndex</p></article>
        <article><h3>Agentic AI</h3><p>ReAct agents, agentic automation, tool calling, OpenAI, Gemini, intelligent document understanding</p></article>
        <article><h3>Machine Learning</h3><p>Logistic and linear regression, PCA, t-SNE, Random Forest, XGBoost, Prophet, TFT, feature engineering</p></article>
        <article><h3>Deep Learning</h3><p>ANN, CNN, RNN, PyTorch, Keras</p></article>
        <article><h3>Programming &amp; Data</h3><p>Python, SQL, Pandas, NumPy, SciPy, Scikit-learn, NLTK, Hugging Face Transformers, Matplotlib, Seaborn, Plotly</p></article>
        <article><h3>Cloud &amp; Tools</h3><p>AWS S3, EC2, Azure Databricks, Boto3</p></article>
      </div>
    </section>

    <section class="section" id="education" aria-labelledby="education-title">
      <div class="section-heading"><span>05.</span><h2 id="education-title">Education</h2></div>
      <div class="section-content education-list">
        <article><p class="date">2022</p><h3>PG Diploma in AI and ML</h3></article>
        <article><p class="date">2017</p><h3>M.Tech — Computer Science &amp; Engineering</h3><p>SGGS Institute of Engineering &amp; Technology, Nanded · CGPA 9.1</p></article>
        <article><p class="date">2015</p><h3>B.Tech — Computer Science &amp; Engineering</h3><p>SGGS Institute of Engineering &amp; Technology, Nanded · CGPA 8.3</p></article>
      </div>
    </section>

    <section class="section" id="interests" aria-labelledby="interests-title">
      <div class="section-heading"><span>06.</span><h2 id="interests-title">Interests</h2></div>
      <div class="section-content interest-grid"><article><h3>Professional interests</h3><p>Generative AI, agentic systems, NLP, data storytelling, responsible intelligent automation</p></article><article><h3>Personal interests</h3><p>Continuous learning and exploring emerging AI ideas</p></article></div>
    </section>

    <section class="section gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div class="section-heading"><span>07.</span><h2 id="gallery-title">Gallery</h2></div>
      <div class="section-content gallery-grid">
        <figure><img src="/images/portrait-crop.jpg" alt="Portrait of Bhagyashree Barde" loading="lazy" width="1850" height="1850" /><figcaption>Bhagyashree Barde</figcaption></figure>
      </div>
    </section>

    <section class="section contact-section" id="contact" aria-labelledby="contact-title">
      <div class="section-heading"><span>08.</span><h2 id="contact-title">Contact Me</h2></div>
      <div class="section-content contact-grid">
        <p class="lead">Let’s build thoughtful AI solutions and explore meaningful data problems.</p>
        <div class="contact-links"><a href="mailto:bhagyashree.b0112@gmail.com">Email</a><a href="mailto:bhagyashree.b0112@gmail.com">bhagyashree.b0112@gmail.com</a><a href="https://github.com/bhagyashreeb12" target="_blank" rel="noreferrer">GitHub</a><a href="https://ieeexplore.ieee.org/document/8250563" target="_blank" rel="noreferrer">Published research</a></div>
      </div>
    </section>
  </main>

  <footer><p>© 2026 Bhagyashree Barde</p><p>Pune, India</p><a href="#top">Back to top</a></footer>
`

const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')!
const nav = document.querySelector<HTMLElement>('#primary-nav')!

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!open))
  nav.classList.toggle('open', !open)
})

nav.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false')
    nav.classList.remove('open')
  })
})

const sections = navItems.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      nav.querySelectorAll('a').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
      })
    }
  })
}, { rootMargin: '-35% 0px -55%', threshold: 0 })
sections.forEach((section) => observer.observe(section))
