function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Ana icerige atla
      </a>

      <header className="site-header">
        <div className="container">
          <h1 className="site-title">Omer Faruk Selcuk - Kisisel Portfolyo</h1>
          <nav aria-label="Ana navigasyon">
            <ul className="nav-list">
              <li>
                <a href="#hakkimda">Hakkimda</a>
              </li>
              <li>
                <a href="#projeler">Projeler</a>
              </li>
              <li>
                <a href="#iletisim">Iletisim</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section id="hakkimda" className="section">
          <div className="container">
            <h2>Hakkimda</h2>

            <div className="about-layout">
              <figure className="profile-figure">
                <img
                  src="/profil.jpg"
                  alt="Omer Faruk Selcuk'un profil fotografi"
                  className="profile-image"
                />
                <figcaption>Omer Faruk Selcuk</figcaption>
              </figure>

              <div>
                <p>
                  Firat Universitesi Yazilim Muhendisligi 3. sinif ogrencisiyim. Java, C#, Python
                  ve web teknolojileriyle projeler gelistiriyor, oyun gelistirme ve yapay zeka
                  tabanli projeler uzerinde kendimi gelistiriyorum.
                </p>

                <p>
                  Daha once Inpimo Consultancy ve Ind Bilisim&apos;de oyun gelistirme ve yazilim
                  alaninda staj yaptim. Google Developer Student Clubs projelerinde aktif olarak
                  gorev aldım.
                </p>

                <h3>Kullandigim Teknolojiler</h3>
                <ul className="tech-list">
                  <li>Java, C#, Python</li>
                  <li>HTML, CSS, React, TypeScript</li>
                  <li>Unity ile oyun gelistirme</li>
                  <li>Laravel, temel backend gelistirme</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="projeler" className="section">
          <div className="container">
            <h2>Projelerim</h2>

            <div className="projects-grid">
              <article className="project-card">
                <h3>YOK Atlas Bilgilendirme Sistemi</h3>
                <p>
                  Laravel ile gelistirilmis, ogrencilerin universite ve bolum secim surecini
                  kolaylastirmayi hedefleyen bir web uygulamasi. Scrum Master olarak gorev aldigim
                  takim projesi.
                </p>
                <p>
                  <strong>Teknolojiler:</strong> Laravel, MySQL, HTML, CSS, JavaScript
                </p>
              </article>

              <article className="project-card">
                <h3>Pygame ile 2D Oyun</h3>
                <p>
                  Pygame kutuphanesi kullanilarak gelistirilmis, seviye tabanli 2D oyun. Karakter
                  kontrolu, skor sistemi ve farkli zorluk seviyeleri iceriyor.
                </p>
                <p>
                  <strong>Teknolojiler:</strong> Python, Pygame
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="iletisim" className="section">
          <div className="container">
            <h2>Iletisim</h2>

            <form action="#" method="POST" noValidate>
              <fieldset>
                <legend>Iletisim Formu</legend>

                <div className="form-group">
                  <label htmlFor="name">Ad Soyad :</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    aria-describedby="name-error"
                  />
                  <small id="name-error" className="error-msg" role="alert" />
                </div>

                <div className="form-group">
                  <label htmlFor="email">E-posta :</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    aria-describedby="email-error"
                  />
                  <small id="email-error" className="error-msg" role="alert" />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Konu :</label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    aria-describedby="subject-error"
                  >
                    <option value="">-- Seciniz --</option>
                    <option value="is">Is Teklifi</option>
                    <option value="soru">Soru</option>
                    <option value="oneri">Oneri</option>
                  </select>
                  <small id="subject-error" className="error-msg" role="alert" />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Mesajiniz :</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    minLength={10}
                    aria-describedby="message-error"
                  />
                  <small id="message-error" className="error-msg" role="alert" />
                </div>

                <button type="submit">Gonder</button>
              </fieldset>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; 2025 Omer Faruk Selcuk. Tum haklari saklidir.</p>
          <p>
            <a href="https://github.com/farukselcuk">GitHub</a> ·{' '}
            <a href="https://www.linkedin.com/in/omerfarukselcuk/">LinkedIn</a>
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
