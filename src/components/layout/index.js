import "./layout.scss";
import React from "react";
import Slider from "react-slick";
import Marquee from "react-fast-marquee";

export default function Layout() {
  const settings = {
    
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
        responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true
        }
      },
         {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
    ]
};
  
  return (
    <>
       <div className="layout-back">
        <div className="container">
          <h1>Buying a house in Spain? Find your dream home.</h1>
          <div className="truebutton-grid">
            <div className="truebutton-flex">
              <img
                src={"https://www.puurspanje.nl/assets/check-green.svg"}
                alt=""
              />
              <p>1000+ dream homes realized</p>
            </div>
            <div className="truebutton-flex">
              <img
                src={"https://www.puurspanje.nl/assets/check-green.svg"}
                alt=""
              />
              <p>20+ years of experience as real estate agents</p>
            </div>
          </div>
          <div>
            <h2>
              Buy your dream home in Spain effortlessly? You can do that with
              Puurspanje, your full service 🏆award-winning Dutch-speaking real
              estate agent in Spain, on the{" "} As a Dutch and Belgian real estate agent specialized in the
              Spanish real estate market, we guide you step by step in finding
              your dream home under the sun.
            </h2>
          </div>
          <div className="button-flex">
            <button type="button" className="button1">
              To offer
            </button>
            <button type="button" className="button2">
              Discover the region
            </button>
          </div>
        </div>
      </div> 
       <div className="layout-back1">
        <div className="container">
          <h2>Directly to</h2>
        </div>
      </div> 
       <div>
        <img
          src={
            "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F5b1df605-f427-4d89-9fa5-669ace4dd0a7.png&w=1920&q=75"
          }
          alt=""
        />
        <div className="container">
          <div className="card-grid">
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F21b84005-6947-4ed1-bd86-87009b2caf1d.png&w=1920&q=75"
                }
                alt=""
              />
            </div>
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F21b84005-6947-4ed1-bd86-87009b2caf1d.png&w=1920&q=75"
                }
                alt=""
              />
            </div>
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F21b84005-6947-4ed1-bd86-87009b2caf1d.png&w=1920&q=75"
                }
                alt=""
              />
            </div>
          </div>
        </div>
      </div> 
       <div className="layout-back2">
        <div className="container">
          <div className="layout2-grid">
            <div>
              <h3>Houses for sale in Spain: discover the best offers</h3>
            </div>
            <div>
              <p>
                What is stopping you from going all out for your dream and
                buying a house in Spain? You don't have to worry about the
                price. You can already have an apartment from 175,000 euros and
                a villa from 300,000 euros.
              </p>
              <button type="button">View all properties</button>
            </div>
          </div>
        </div>
      </div> 
       <div className="container">
        <div className="card1-grid">
          <div>
            <div className="border">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F6f445dde-1597-480d-b374-354184484ca7.jpg&w=2048&q=75"
                }
                alt=""
              />
              <p>Penthouse in Los Alcazares, Costa Calida, Spain</p>
              <h5>€369,000</h5>
            </div>
            <div className="feature">
              <div className="flex-icons">
                <div className="flex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/bed.3448ca27.svg"
                    }
                    alt=""
                  />
                  <p>2</p>
                </div>
                <div className="flex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/bathroom.01adab77.svg"
                    }
                    alt=""
                  />
                  <p>2</p>
                </div>
              </div>
              <p>Property ID:17048</p>
            </div>
          </div>
          <div>
            <div className="border">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F6f445dde-1597-480d-b374-354184484ca7.jpg&w=2048&q=75"
                }
                alt=""
              />
              <p>Penthouse in Los Alcazares, Costa Calida, Spain</p>
              <h5>€369,000</h5>
            </div>
            <div className="feature">
              <div className="flex-icons">
                <div className="flex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/bed.3448ca27.svg"
                    }
                    alt=""
                  />
                  <p>2</p>
                </div>
                <div className="flex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/bathroom.01adab77.svg"
                    }
                    alt=""
                  />
                  <p>2</p>
                </div>
              </div>
              <p>Property ID:17048</p>
            </div>
          </div>
          <div>
            <div className="border">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F6f445dde-1597-480d-b374-354184484ca7.jpg&w=2048&q=75"
                }
                alt=""
              />
              <p>Penthouse in Los Alcazares, Costa Calida, Spain</p>
              <h5>€369,000</h5>
            </div>
            <div className="feature">
              <div className="flex-icons">
                <div className="flex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/bed.3448ca27.svg"
                    }
                    alt=""
                  />
                  <p>2</p>
                </div>
                <div className="flex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/bathroom.01adab77.svg"
                    }
                    alt=""
                  />
                  <p>2</p>
                </div>
              </div>
              <p>Property ID:17048</p>
            </div>
          </div>
        </div>
      </div> 
       <div className="layout-back3">
        <div className="container">
          <h5>Pure Spain, more than an estate agent!</h5>
          <div className="purespan">
            <p>
              Are you looking for a reliable, Dutch-speaking real estate agent
              in Spain? If you do business with Puurspanje, you do business with
              a professional family business. We know you by name and have been
              working with heart and soul since 2005 to make your housing dreams
              come true. Are you looking for a{" "}
            </p>
            <p>
              {" "}
              These regions hold no secrets for us: tell us your housing
              requirements and you will find the house that suits you perfectly.{" "}
            </p>
            <p>
              With our expertise as a Dutch/Belgian speaking real estate agent
              in Spain, we help our clients every step of the way, from
              selecting the perfect property to arranging all legal matters.
            </p>
            <img
              src={
                "https://cdn.yoshki.com/AIPP/Verification/275/0/-Smart-Badge.png?a=121*012801280128@5501210126012601230124012101060=90=50=@0550=90=7"
              }
              alt=""
            />
            <h6>
              Ook na het aankoopproces kunt u op ons rekenen. Hebt u
              bijvoorbeeld hulp nodig met een verzekeringsaanvraag of uw
              internetaansluiting, belt u ons dan gerust!
            </h6>
          </div>
          <div className="gridbox">
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2Fd03e5a26-38c0-4804-9e62-3a5fbb431c59&w=1920&q=75"
                }
                alt=""
              />
            </div>
            <div className="grid-child">
              <div className="grid-child-card">
                <h4>
                  Building a house in Spain? We oversee the construction process
                </h4>
                <h6>
                  Strict supervision of the construction process and regular
                  inspections to ensure the quality of the property, that is
                  what we stand for. You can watch yourself via your personal
                  page! And feel free to call us with questions.
                </h6>
                <p>Discover</p>
              </div>
              <div className="grid-child-card">
                <h4>
                  Building a house in Spain? We oversee the construction process
                </h4>
                <h6>
                  Strict supervision of the construction process and regular
                  inspections to ensure the quality of the property, that is
                  what we stand for. You can watch yourself via your personal
                  page! And feel free to call us with questions.
                </h6>
                <p>Discover</p>
              </div>
              <div className="grid-child-card1">
                <h4>
                  Dutch speaking real estate agent in Spain with hundreds of
                  very satisfied customers
                </h4>
                <h6>
                  Puurspanje only works with the best project developers in
                  Spain. It is therefore possible that you cannot find a
                  specific project on our site. This has a reason.
                </h6>
                <p>Discover</p>
              </div>
            </div>
          </div>
        </div>
      </div> 
       <div className="layout-back4">
        <div className="container">
          <h2>Dutch speaking real estate agent in Spain</h2>
          <p>
            Puurspanje is the Dutch-speaking real estate agent in Spain who
            succeeds in finding the right dream home for everyone. Again and
            again, but each time differently. We arrange everything, from the
            purchase contract and legal matters to the interior, internet and
            insurance. And we do all of that completely free of charge! Because
            two things are central: personal service and satisfied customers.
            Buying a house in Spain has never been so easy and relaxed.{" "}
          </p>
          <p>
            Do you already know what requirements your dream home should meet?
            Simply create a free search profile. We will then send you a
            personal top 5 within 24 hours.
          </p>
          <img
            src={
              "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F9c12bf03-204a-487b-b411-1517f67a3eb5.webp&w=1920&q=75"
            }
            alt=""
          />
        </div>
      </div> 
       <div className="layout-back5">
        <div className="container">
          <h2>Huis kopen in Spanje? Dit is de beste regio!</h2>
          <p>
            Gemiddeld 300 dagen zon per jaar, een uitgestrekte kustlijn vol
            grote en kleine stranden, idyllische dorpjes en bruisende steden: de
            Costa Cálida en Costa Blanca Zuid in Spanje zijn de laatste
            verborgen mediterrane schatten, amper beïnvloed door massatoerisme.
            De stranden en de natuur hebben hun natuurlijke schoonheid behouden.
            En de cultuur is authentiek gebleven. Proef van het leven in het
            echte Spanje!
          </p>
          <div className="postion">
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F6cbc9904-8012-4b0a-8f5e-3e68cb887a9e&w=1920&q=75"
                }
                alt=""
              />
            </div>
            <div className="text">
              <h4>Beste regio van spanje</h4>
              <div className="text2">
                <h5>
                  Puurspanje werkt enkel samen met de beste projectontwikkelaars
                  in Spanje.
                </h5>
                <button type="button">Verken de regio</button>
              </div>
            </div>
          </div>
          <div className="layout5-grid">
            <img
              src={
                "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F456b7f32-7a27-4077-81a5-794339c6b05c.webp&w=1920&q=75"
              }
              alt=""
            />
            <img
              src={
                "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fpuurspanje-new-object-storage-next.ams3.cdn.digitaloceanspaces.com%2F189fc6a0-c8c9-4874-9743-9da2d0c8d7b4.jpg&w=1920&q=75"
              }
              alt=""
            />
          </div>
        </div>
      </div> 
       <div className="layout-back6">
        <div className="container">
          <h2>Waarom een huis kopen in Spanje met Puurspanje?</h2>
          <div className="layout6-grid">
            <div className="layout6-card">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F0fbcc551-b8ec-4852-829d-dbefd6c6d40d&w=128&q=75"
                }
                alt=""
              />
              <p>Nederlandstalige makelaar in Spanje</p>
              <span>
                Spreekt u Nederlands of Vlaams en bent u zelf geen ster in de
                Spaanse taal? Geen zorgen, we helpen u graag bij het vinden van
                uw droomhuis. Puurspanje is een Nederlandstalige makelaar in
                Spanje. U kunt dus gewoon in uw eigen taal uitleggen wat u
                precies zoekt in uw nieuwe woning.
              </span>
            </div>
            <div className="layout6-card">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F0fbcc551-b8ec-4852-829d-dbefd6c6d40d&w=128&q=75"
                }
                alt=""
              />
              <p>Nederlandstalige makelaar in Spanje</p>
              <span>
                Spreekt u Nederlands of Vlaams en bent u zelf geen ster in de
                Spaanse taal? Geen zorgen, we helpen u graag bij het vinden van
                uw droomhuis. Puurspanje is een Nederlandstalige makelaar in
                Spanje. U kunt dus gewoon in uw eigen taal uitleggen wat u
                precies zoekt in uw nieuwe woning.
              </span>
            </div>
            <div className="layout6-card">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F0fbcc551-b8ec-4852-829d-dbefd6c6d40d&w=128&q=75"
                }
                alt=""
              />
              <p>Nederlandstalige makelaar in Spanje</p>
              <span>
                Spreekt u Nederlands of Vlaams en bent u zelf geen ster in de
                Spaanse taal? Geen zorgen, we helpen u graag bij het vinden van
                uw droomhuis. Puurspanje is een Nederlandstalige makelaar in
                Spanje. U kunt dus gewoon in uw eigen taal uitleggen wat u
                precies zoekt in uw nieuwe woning.
              </span>
            </div>
            <div className="layout6-card">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F0fbcc551-b8ec-4852-829d-dbefd6c6d40d&w=128&q=75"
                }
                alt=""
              />
              <p>Nederlandstalige makelaar in Spanje</p>
              <span>
                Spreekt u Nederlands of Vlaams en bent u zelf geen ster in de
                Spaanse taal? Geen zorgen, we helpen u graag bij het vinden van
                uw droomhuis. Puurspanje is een Nederlandstalige makelaar in
                Spanje. U kunt dus gewoon in uw eigen taal uitleggen wat u
                precies zoekt in uw nieuwe woning.
              </span>
            </div>
            <div className="layout6-card">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F0fbcc551-b8ec-4852-829d-dbefd6c6d40d&w=128&q=75"
                }
                alt=""
              />
              <p>Nederlandstalige makelaar in Spanje</p>
              <span>
                Spreekt u Nederlands of Vlaams en bent u zelf geen ster in de
                Spaanse taal? Geen zorgen, we helpen u graag bij het vinden van
                uw droomhuis. Puurspanje is een Nederlandstalige makelaar in
                Spanje. U kunt dus gewoon in uw eigen taal uitleggen wat u
                precies zoekt in uw nieuwe woning.
              </span>
            </div>
            <div className="layout6-card">
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F0fbcc551-b8ec-4852-829d-dbefd6c6d40d&w=128&q=75"
                }
                alt=""
              />
              <p>Nederlandstalige makelaar in Spanje</p>
              <span>
                Spreekt u Nederlands of Vlaams en bent u zelf geen ster in de
                Spaanse taal? Geen zorgen, we helpen u graag bij het vinden van
                uw droomhuis. Puurspanje is een Nederlandstalige makelaar in
                Spanje. U kunt dus gewoon in uw eigen taal uitleggen wat u
                precies zoekt in uw nieuwe woning.
              </span>
            </div>
          </div>
        </div>
      </div> 
       <div className="layout-back7">
        <div className="container">
          <h2>Uitgelichte PLAATSEN</h2>
          <p>
            De Costa Cálida en Costa Blanca Zuid in Spanje zijn de laatste
            verborgen Mediterrane schatten, amper beïnvloed door massatoerisme.
          </p>
        </div>

        <div className="container1">
          <Slider {...settings}>
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F%2F2e1678da-137d-4eeb-aab8-43c2169c612e&w=1920&q=75"
                }
                alt=""
              />
              <h3>Roldan</h3>
              <span>
                Overweegt u een huis te kopen in Spanje en zoekt u een plek met
                zowel rust als levendigheid? Roldán,
              </span>
              <a href="blank">Ontdekken</a>
            </div>
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F%2F2e1678da-137d-4eeb-aab8-43c2169c612e&w=1920&q=75"
                }
                alt=""
              />
              <h3>Roldan</h3>
              <span>
                Overweegt u een huis te kopen in Spanje en zoekt u een plek met
                zowel rust als levendigheid? Roldán,
              </span>
              <a href="blank">Ontdekken</a>
            </div>
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F%2F2e1678da-137d-4eeb-aab8-43c2169c612e&w=1920&q=75"
                }
                alt=""
              />
              <h3>Roldan</h3>
              <span>
                Overweegt u een huis te kopen in Spanje en zoekt u een plek met
                zowel rust als levendigheid? Roldán,
              </span>
              <a href="blank">Ontdekken</a>
            </div>
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F%2F2e1678da-137d-4eeb-aab8-43c2169c612e&w=1920&q=75"
                }
                alt=""
              />
              <h3>Roldan</h3>
              <span>
                Overweegt u een huis te kopen in Spanje en zoekt u een plek met
                zowel rust als levendigheid? Roldán,
              </span>
              <a href="blank">Ontdekken</a>
            </div>
            <div>
              <img
                src={
                  "https://www.puurspanje.nl/_next/image/?url=https%3A%2F%2Fadmin.puurspanje.nl%2Fassets%2F%2F2e1678da-137d-4eeb-aab8-43c2169c612e&w=1920&q=75"
                }
                alt=""
              />
              <h3>Roldan</h3>
              <span>
                Overweegt u een huis te kopen in Spanje en zoekt u een plek met
                zowel rust als levendigheid? Roldán,
              </span>
              <a href="blank">Ontdekken</a>
            </div>
          </Slider>
        </div>
      </div> 
      <div className="marquee-back">
        <h2>Wat klanten zeggen</h2>
        <Marquee>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
        </Marquee>
        <Marquee direction="right">
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
          <div className="marqueebox">
            <div className="marqueeboxflex">
              <img
                src={
                  "https://admin.puurspanje.nl/assets/1dbe1693-951a-4da5-9860-bc3923f87f18.jpg"
                }
                alt=""
              />
              <div>
                <p>Edith & Jos</p>
                <div className="imgflex">
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                  <img
                    src={
                      "https://www.puurspanje.nl/_next/static/media/ratingstar.d44d7e74.svg"
                    }
                    alt=""
                  />
                </div>
              </div>
            </div>
            <p>
              Puurspanje heeft me niet alleen vanaf het eerste contact geholpen
              met het vinden van een perfecte woning op een prettige locatie,
              maar ook
            </p>
          </div>
        </Marquee>
      </div> 
       <div className="layout-back8">
        <div className="container">
          <h2>Veelgestelde vragen</h2>
          <div className="layout-backbox">
            <p>Is het verstandig om een huis in Spanje te kopen?</p>
            <svg
              style={{ width: "20px" }}
              class="cursor-pointer transition-transform duration-300 ease-in-out transform rotate-0 "
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"></path>
            </svg>
          </div>
          <div className="layout-backbox">
            <p>Is het verstandig om een huis in Spanje te kopen?</p>
            <svg
              style={{ width: "20px" }}
              class="cursor-pointer transition-transform duration-300 ease-in-out transform rotate-0 "
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"></path>
            </svg>
          </div>
          <div className="layout-backbox">
            <p>Is het verstandig om een huis in Spanje te kopen?</p>
            <svg
              style={{ width: "20px" }}
              class="cursor-pointer transition-transform duration-300 ease-in-out transform rotate-0 "
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"></path>
            </svg>
          </div>
          <div className="layout-backbox">
            <p>Is het verstandig om een huis in Spanje te kopen?</p>
            <svg
              style={{ width: "20px" }}
              class="cursor-pointer transition-transform duration-300 ease-in-out transform rotate-0 "
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"></path>
            </svg>
          </div>
          <div className="layout-backbox">
            <p>Is het verstandig om een huis in Spanje te kopen?</p>
            <svg
              style={{ width: "20px" }}
              class="cursor-pointer transition-transform duration-300 ease-in-out transform rotate-0 "
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"></path>
            </svg>
          </div>
          <div className="layout-backbox">
            <p>Is het verstandig om een huis in Spanje te kopen?</p>
            <svg
              style={{ width: "20px" }}
              class="cursor-pointer transition-transform duration-300 ease-in-out transform rotate-0 "
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"></path>
            </svg>
          </div>
          <div className="layout-backbox">
            <p>Is het verstandig om een huis in Spanje te kopen?</p>
            <svg
              style={{ width: "20px" }}
              class="cursor-pointer transition-transform duration-300 ease-in-out transform rotate-0 "
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"></path>
            </svg>
          </div>
        </div>
      </div> 
      <div className="layout-back9">
        <div className="container">
          <h2>Snel uw Spaanse droomhuis vinden?</h2>
          <p>
            Abonneer u op onze nieuwsbrief! 97% van onze abonnees beoordeelt
            onze nieuwsbrief als nuttig en positief.
          </p>
          <div className="inputflex">
            <input type="name" placeholder="Email" />
            <button type="button">AANMELDEN</button>
          </div>
        </div>
      </div> 
       <div className="layout-back10">
        <div>
          <img
            src={
              "https://admin.puurspanje.nl/assets/a1a8484a-5a10-4f5e-8a9f-b2522ef3f099"
            }
            alt=""
          />
        </div>
        <div className="text">
          <h2>Direct 5 <br></br> droomhuizen in uw <br></br> inbox</h2>
          <p>Maak nu een zoekprofiel aan en ontvang binnen 24 uur een gepersonaliseerde top 5 van Spaanse huizen in uw inbox.</p>
          <div className="buttnflex">
                    <button type="button">Gratis zoekprofiel aanmaken</button>

          </div>
        </div>
      </div> 
    </>
  );
}
