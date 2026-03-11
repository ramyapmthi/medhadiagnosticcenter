const fs = require('fs');
const path = require('path');

const header = `
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{{TITLE}} | Medha Diagnostic Center</title>
    <meta name="description" content="{{DESC}}" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header class="header scrolled" id="header">
      <div class="container header-container">
        <div class="logo">
          <a href="index.html" style="display: flex; align-items: center; gap: 12px; text-decoration: none;">
            <i class="fa-solid fa-microscope logo-icon"></i>
            <div class="logo-text">
              <h2>Medha</h2>
              <span>Diagnostic Center</span>
            </div>
          </a>
        </div>
        <nav class="nav-links">
          <a href="index.html">Home</a>
          <a href="about.html">About</a>
          <a href="radiology.html">Radiology</a>
          <a href="pathology.html">Pathology</a>
          <a href="reviews.html">Reviews</a>
          <a href="contact.html">Contact</a>
        </nav>
        <div class="header-actions">
          <div class="contact-info-header">
            <span class="hours"><i class="fa-regular fa-clock"></i> 24/7 Open</span>
          </div>
          <a href="tel:08612328787" class="btn btn-outline"><i class="fa-solid fa-phone"></i> 0861 232 8787</a>
        </div>
        <button class="mobile-menu-btn" id="mobile-menu-btn">
          <i class="fa-solid fa-bars"></i>
        </button>
      </div>
      <div class="mobile-menu" id="mobile-menu">
        <a href="index.html" class="mobile-link">Home</a>
        <a href="about.html" class="mobile-link">About Us</a>
        <a href="radiology.html" class="mobile-link">Radiology Services</a>
        <a href="pathology.html" class="mobile-link">Pathology Lab</a>
        <a href="reviews.html" class="mobile-link">Reviews</a>
        <a href="contact.html" class="mobile-link">Contact</a>
      </div>
    </header>

    <div class="mobile-sticky-cta">
      <a href="tel:08612328787" class="cta-item call"><i class="fa-solid fa-phone"></i> Call</a>
      <a href="https://wa.me/9108612328787" class="cta-item whatsapp"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
      <a href="index.html#appointment" class="cta-item book"><i class="fa-regular fa-calendar-check"></i> Book</a>
    </div>
`;

const footer = `
    <footer class="footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <div class="logo">
            <div class="logo-text-light">
              <h2>Medha</h2>
              <span>Diagnostic Center</span>
            </div>
          </div>
          <p>Accurate Diagnosis. Trusted Care.</p>
        </div>
        <div class="footer-contact">
          <h3>Contact Info</h3>
          <ul>
            <li><i class="fa-solid fa-location-dot"></i> HMR Heights, Near Venkataramana Hotel, Pogathota, Nellore, Andhra Pradesh 524001</li>
            <li><i class="fa-solid fa-phone"></i> 0861 232 8787</li>
            <li><i class="fa-solid fa-clock"></i> Open 24 Hours</li>
          </ul>
        </div>
      </div>
    </footer>
    <script src="script.js"></script>
  </body>
</html>
`;

function buildPage(title, desc, content) {
    return `<!DOCTYPE html>\n<html lang="en">\n` + 
        header.replace('{{TITLE}}', title).replace('{{DESC}}', desc) + 
        content + 
        footer;
}

const bookingForm = `
          <div class="booking-form-card reveal-right">
            <h2 class="form-title">Book {{SERVICE}} Appointment</h2>
            <form action="#" method="POST" class="appointment-form" id="bookingForm">
              <div class="form-group">
                <input type="text" id="fullName" placeholder="Full Name" required />
              </div>
              <div class="form-group">
                <input type="tel" id="phoneNumber" placeholder="Phone Number" required />
              </div>
              <div class="form-group">
                <select id="testType" required>
                  <option value="" disabled selected>Select Service</option>
                  <option value="1.5 Tesla MRI" {{SELECTED_MRI}}>1.5 Tesla MRI</option>
                  <option value="32 MS Ultra CT" {{SELECTED_CT}}>32 MS Ultra CT</option>
                  <option value="Ultrasound" {{SELECTED_US}}>Ultrasound / Colour Doppler</option>
                  <option value="Mammography" {{SELECTED_MAM}}>Mammography</option>
                  <option value="Digital X-Ray" {{SELECTED_XR}}>Digital X-Ray</option>
                </select>
              </div>
              <div class="form-group">
                <input type="date" id="preferredDate" required />
              </div>
              <div class="form-group">
                <textarea id="message" rows="3" placeholder="Message"></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Book Appointment</button>
              <div class="form-divider"><span>OR</span></div>
              <div style="display: flex; gap: 16px">
                <a href="tel:08612328787" class="btn btn-outline btn-block" style="text-align: center;">
                  <i class="fa-solid fa-phone"></i> Call Now
                </a>
                <a href="https://wa.me/9108612328787" class="btn btn-whatsapp btn-block" style="text-align: center;">
                  <i class="fa-brands fa-whatsapp"></i> WhatsApp Booking
                </a>
              </div>
            </form>
          </div>
`;

function getBookingForm(serviceCode) {
    let form = bookingForm.replace('{{SERVICE}}', '');
    form = form.replace('{{SELECTED_MRI}}', serviceCode === 'MRI' ? 'selected' : '');
    form = form.replace('{{SELECTED_CT}}', serviceCode === 'CT' ? 'selected' : '');
    form = form.replace('{{SELECTED_US}}', serviceCode === 'US' ? 'selected' : '');
    form = form.replace('{{SELECTED_MAM}}', serviceCode === 'MAM' ? 'selected' : '');
    form = form.replace('{{SELECTED_XR}}', serviceCode === 'XR' ? 'selected' : '');
    return form;
}

const aboutContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>About Medha Diagnostic Center</h1>
        <p>Medha Diagnostic Center is a trusted diagnostic facility in Nellore offering advanced radiology and laboratory services. With modern equipment, trained technicians, and accurate diagnostic processes, the center helps doctors and patients receive reliable medical results.</p>
      </div>
    </section>
    <section class="section-padding">
      <div class="container">
        <div class="about-grid">
            <div class="reveal-up">
                <h2 class="section-title">Our Mission</h2>
                <p>To deliver accurate diagnostic services with patient care and reliability.</p>
                
                <h2 class="section-title" style="margin-top: 30px;">Our Vision</h2>
                <p>To become a trusted diagnostic partner for patients and hospitals in Nellore.</p>
            </div>
            <div class="reveal-up delay-1">
                <h2 class="section-title">Why Patients Trust Us</h2>
                <ul class="content-list" style="margin-bottom: 30px;">
                    <li><i class="fa-solid fa-check"></i> <strong>Advanced medical equipment</strong></li>
                    <li><i class="fa-solid fa-check"></i> <strong>Experienced technicians</strong></li>
                    <li><i class="fa-solid fa-check"></i> <strong>Fast and accurate reports</strong></li>
                    <li><i class="fa-solid fa-check"></i> <strong>24/7 diagnostic services</strong></li>
                </ul>
                <a href="index.html#appointment" class="btn btn-primary">Book Appointment</a>
            </div>
        </div>
      </div>
    </section>
`;

const radiologyContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>Advanced Radiology Services</h1>
        <p>Our imaging diagnostics use state-of-the-art technology to capture detailed structures inside your body, ensuring the clearest medical insights.</p>
      </div>
    </section>

    <section class="services section-padding bg-light">
      <div class="container">
        <div class="services-grid">
          
          <div class="service-card reveal-up">
            <div class="service-icon"><i class="fa-solid fa-magnet"></i></div>
            <h3>1.5 Tesla MRI</h3>
            <p>High-resolution MRI imaging for brain, spine, and joints.</p>
            <div style="display:flex; gap:10px; margin-top:20px;">
                <a href="mri-scan.html" class="btn btn-outline" style="flex:1; text-align:center;">Learn More</a>
                <a href="index.html#appointment" class="btn btn-primary" style="flex:1; text-align:center;">Book Appointment</a>
            </div>
          </div>

          <div class="service-card reveal-up delay-1">
            <div class="service-icon"><i class="fa-solid fa-x-ray"></i></div>
            <h3>32 MS Ultra CT Scan</h3>
            <p>Advanced CT imaging for fast and accurate diagnosis.</p>
            <div style="display:flex; gap:10px; margin-top:20px;">
                <a href="ct-scan.html" class="btn btn-outline" style="flex:1; text-align:center;">Learn More</a>
                <a href="index.html#appointment" class="btn btn-primary" style="flex:1; text-align:center;">Book Appointment</a>
            </div>
          </div>

          <div class="service-card reveal-up delay-2">
            <div class="service-icon"><i class="fa-solid fa-wave-square"></i></div>
            <h3>Ultrasound / Colour Doppler</h3>
            <p>Safe imaging for pregnancy, abdominal scans, and blood flow analysis.</p>
            <div style="display:flex; gap:10px; margin-top:20px;">
                <a href="ultrasound.html" class="btn btn-outline" style="flex:1; text-align:center;">Learn More</a>
                <a href="index.html#appointment" class="btn btn-primary" style="flex:1; text-align:center;">Book Appointment</a>
            </div>
          </div>

          <div class="service-card reveal-up">
            <div class="service-icon"><i class="fa-solid fa-person-breastfeeding"></i></div>
            <h3>Mammography</h3>
            <p>Breast cancer screening and early detection imaging.</p>
            <div style="display:flex; gap:10px; margin-top:20px;">
                <a href="mammography.html" class="btn btn-outline" style="flex:1; text-align:center;">Learn More</a>
                <a href="index.html#appointment" class="btn btn-primary" style="flex:1; text-align:center;">Book Appointment</a>
            </div>
          </div>

          <div class="service-card reveal-up delay-1">
            <div class="service-icon"><i class="fa-solid fa-bone"></i></div>
            <h3>Digital X-Ray</h3>
            <p>High clarity digital X-ray imaging for bones and chest.</p>
            <div style="display:flex; gap:10px; margin-top:20px;">
                <a href="x-ray.html" class="btn btn-outline" style="flex:1; text-align:center;">Learn More</a>
                <a href="index.html#appointment" class="btn btn-primary" style="flex:1; text-align:center;">Book Appointment</a>
            </div>
          </div>

        </div>
      </div>
    </section>
`;

const pathologyContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>Central Diagnostic Laboratory</h1>
        <p>Medha Diagnostic Center provides comprehensive laboratory testing services using modern diagnostic techniques and trained lab technicians.</p>
      </div>
    </section>

    <section class="services section-padding bg-light">
      <div class="container">
        <div class="services-grid">
          
          <div class="service-card reveal-up">
            <div class="service-icon"><i class="fa-solid fa-vial"></i></div>
            <h3>Pathology</h3>
            <p>Routine blood tests, hematology, and diagnostic testing.</p>
          </div>

          <div class="service-card reveal-up delay-1">
            <div class="service-icon"><i class="fa-solid fa-dna"></i></div>
            <h3>Biochemistry</h3>
            <p>Tests related to organ function, metabolism, and blood chemistry.</p>
          </div>

          <div class="service-card reveal-up delay-2">
            <div class="service-icon"><i class="fa-solid fa-bacteria"></i></div>
            <h3>Microbiology</h3>
            <p>Detection of infections and microbial testing.</p>
          </div>
          
          <div class="service-card reveal-up">
            <div class="service-icon"><i class="fa-solid fa-microscope"></i></div>
            <h3>Molecular Biology</h3>
            <p>Advanced laboratory diagnostics for specialized conditions.</p>
          </div>

        </div>
        
        <div class="text-center reveal-up" style="margin-top: 40px;">
            <a href="index.html#appointment" class="btn btn-primary btn-large">Book Lab Test</a>
        </div>
      </div>
    </section>
`;

const reviewsContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>Patient Experiences</h1>
        <p>Read what our patients have to say about their experience with Medha Diagnostic Center.</p>
      </div>
    </section>

    <section class="reviews section-padding bg-light" id="reviews">
      <div class="container">
        <div class="reviews-wrapper">
          <div class="reviews-header reveal-left">
            <div class="overall-rating" style="margin-bottom: 30px;">
              <div class="rating-number" style="font-size: 4rem; font-weight: 700; color: var(--primary);">4.3</div>
              <div class="rating-stars" style="font-size: 1.5rem; color: #f59e0b; margin: 10px 0;">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half-stroke"></i>
              </div>
              <p style="font-weight: 600; font-size: 1.1rem;">★ Rating from 300+ patients</p>
            </div>
            <a href="index.html#appointment" class="btn btn-primary">Book an Appointment</a>
          </div>

          <div class="reviews-slider reveal-right" style="display: flex; flex-direction: column; gap: 24px;">
            <div class="review-card">
              <div class="review-stars">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
              </div>
              <p class="review-text">"Friendly staff who understand patient concerns and respond quickly."</p>
              <div class="reviewer-name">- Patient</div>
            </div>
            <div class="review-card">
              <div class="review-stars">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i>
              </div>
              <p class="review-text">"Good service and professional technicians."</p>
              <div class="reviewer-name">- Patient</div>
            </div>
            <div class="review-card">
              <div class="review-stars">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
              </div>
              <p class="review-text">"I recommend this diagnostic center for reliable diagnostic services."</p>
              <div class="reviewer-name">- Patient</div>
            </div>
          </div>
        </div>
      </div>
    </section>
`;

const contactContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>Visit Medha Diagnostic Center</h1>
        <p>Our facility is open 24 hours a day to cater to all your diagnostic and scan needs. Reach out to us below.</p>
      </div>
    </section>

    <section class="booking-location bg-light section-padding" id="location">
      <div class="container">
        <div class="booking-grid">
          
          <div class="location-card reveal-left">
            <h2 class="form-title">Address</h2>
            <p class="location-address">
              HMR Heights<br>
              Near Venkataramana Hotel<br>
              Pogathota, Nellore<br>
              Andhra Pradesh 524001
            </p>
            
            <h2 class="form-title" style="margin-top: 24px;">Phone</h2>
            <p class="location-address">0861 232 8787</p>
            
            <h2 class="form-title" style="margin-top: 24px;">Working Hours</h2>
            <p class="location-address">Open 24 Hours</p>

            <div class="map-container" style="height: 300px; border-radius: var(--radius); overflow: hidden; margin-top: 24px;">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15446.401831776999!2d79.980644!3d14.443505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4c8cb4e112dcfb%3A0xe5a22c5e533c3a91!2sMedha%20Diagnostic%20Center!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style="border: 0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          
          <div class="booking-form-card reveal-right">
            <h2 class="form-title">Contact Form</h2>
            <form action="#" method="POST" class="appointment-form" id="bookingForm">
              <div class="form-group">
                <input type="text" id="fullName" placeholder="Name" required />
              </div>
              <div class="form-group">
                <input type="tel" id="phoneNumber" placeholder="Phone" required />
              </div>
              <div class="form-group">
                <select id="testType" required>
                  <option value="" disabled selected>Service Required</option>
                  <option value="MRI Scan">MRI Scan</option>
                  <option value="CT Scan">CT Scan</option>
                  <option value="Ultrasound">Ultrasound</option>
                  <option value="Mammography">Mammography</option>
                  <option value="Digital X-Ray">Digital X-Ray</option>
                  <option value="Pathology Lab">Pathology</option>
                </select>
              </div>
              <div class="form-group">
                <input type="text" id="preferredTime" placeholder="Preferred Time" required />
              </div>
              <div class="form-group">
                <textarea id="message" rows="3" placeholder="Message"></textarea>
              </div>
              
              <button type="submit" class="btn btn-primary btn-block">Book Appointment</button>
              
              <div class="form-divider"><span>OR</span></div>
              
              <div style="display: flex; gap: 16px">
                <a href="tel:08612328787" class="btn btn-outline btn-block" style="text-align: center;">
                  <i class="fa-solid fa-phone"></i> Call Now
                </a>
                <a href="https://wa.me/9108612328787" class="btn btn-whatsapp btn-block" style="text-align: center;">
                  <i class="fa-brands fa-whatsapp"></i> WhatsApp
                </a>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
`;

const mriContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>1.5 Tesla MRI Scan</h1>
        <p>High-resolution imaging for accurate diagnosis of brain, spine, and joints.</p>
      </div>
    </section>
    <section class="content-section bg-light section-padding">
      <div class="container">
        <div class="service-detail-grid">
          <div class="reveal-left">
            <h2 class="section-title">Service Explanation</h2>
            <p>Our 1.5 Tesla MRI provides incredibly detailed pictures of exactly what is happening inside the patient's body using strong magnetic fields and radio waves, without the use of harmful radiation. It allows our radiologists to see even the smallest anomalies in soft tissues, nerves, and joints.</p>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Conditions Diagnosed</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Brain and spinal cord anomalies</li>
              <li><i class="fa-solid fa-check-circle"></i> Joint abnormalities or injuries</li>
              <li><i class="fa-solid fa-check-circle"></i> Tumors, cysts, and other abnormalities</li>
              <li><i class="fa-solid fa-check-circle"></i> Organ diseases (liver, kidney, etc.)</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Benefits</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Safe and non-invasive procedure</li>
              <li><i class="fa-solid fa-check-circle"></i> No exposure to ionizing radiation</li>
              <li><i class="fa-solid fa-check-circle"></i> Captures exceptionally clear, high-resolution images</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Preparation Instructions</h3>
            <p>Please remove all metal objects (jewelry, watches, hairpins) before the scan. Let the technician know if you have any metal implants or a pacemaker. You may be asked to fast depending on the specific area being scanned.</p>
          </div>
          ${getBookingForm('MRI')}
        </div>
      </div>
    </section>
`;

const ctContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>32 MS Ultra CT Scan</h1>
        <p>Advanced CT imaging for fast and accurate diagnosis.</p>
      </div>
    </section>
    <section class="content-section bg-light section-padding">
      <div class="container">
        <div class="service-detail-grid">
          <div class="reveal-left">
            <h2 class="section-title">Service Explanation</h2>
            <p>Our 32 MS Ultra CT Scanner provides incredibly fast and accurate cross-sectional images of the body. This advanced diagnostic tool enables clear views of internal organs, blood vessels, and bones, crucial for discovering hidden conditions or internal trauma in urgent and non-urgent care alike.</p>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Conditions Diagnosed</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Bone fractures and complex bone tumors</li>
              <li><i class="fa-solid fa-check-circle"></i> Internal bleeding and trauma</li>
              <li><i class="fa-solid fa-check-circle"></i> Chest and lung anomalies (infections, embolisms)</li>
              <li><i class="fa-solid fa-check-circle"></i> Heart disease and vascular disorders</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Benefits</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Unmatched scanning speed for patient comfort</li>
              <li><i class="fa-solid fa-check-circle"></i> Clear output for swift medical decisions with exact localization</li>
              <li><i class="fa-solid fa-check-circle"></i> Cost-effective and extremely reliable</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Preparation Instructions</h3>
            <p>Wear comfortable, loose-fitting clothing. You may be asked to remove jewelry. Fasting for a few hours may be necessary if a contrast dye is required; our team will provide instruction upon booking.</p>
          </div>
          ${getBookingForm('CT')}
        </div>
      </div>
    </section>
`;

const usContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>Ultrasound / Colour Doppler</h1>
        <p>Safe imaging for pregnancy, abdominal scans, and blood flow analysis.</p>
      </div>
    </section>
    <section class="content-section bg-light section-padding">
      <div class="container">
        <div class="service-detail-grid">
          <div class="reveal-left">
            <h2 class="section-title">Service Explanation</h2>
            <p>Ultrasound imaging uses high-frequency sound waves to look inside your body in real time, completely radiation-free. Colour Doppler goes a step further by evaluating the speed and direction of blood flow in real-time, helping doctors visualize blockages or reduced blood flow to major organs and arteries.</p>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Conditions Diagnosed</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Pregnancy monitoring and fetal health</li>
              <li><i class="fa-solid fa-check-circle"></i> Gallbladder issues and kidney stones</li>
              <li><i class="fa-solid fa-check-circle"></i> Liver or abdominal organ enlargement</li>
              <li><i class="fa-solid fa-check-circle"></i> Deep vein thrombosis (DVT) and arterial blockages</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Benefits</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Completely safe with no radiation exposure</li>
              <li><i class="fa-solid fa-check-circle"></i> Exceptional for monitoring soft tissues and fetal growth</li>
              <li><i class="fa-solid fa-check-circle"></i> Instant real-time imaging allowing dynamic evaluations</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Preparation Instructions</h3>
            <p>Depending on the area being examined, you may need to drink several glasses of water to ensure a full bladder (typically for pelvic/pregnancy scans) or fast prior to an abdominal scan.</p>
          </div>
          ${getBookingForm('US')}
        </div>
      </div>
    </section>
`;

const mamContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>Mammography</h1>
        <p>Breast cancer screening and early detection imaging.</p>
      </div>
    </section>
    <section class="content-section bg-light section-padding">
      <div class="container">
        <div class="service-detail-grid">
          <div class="reveal-left">
            <h2 class="section-title">Service Explanation</h2>
            <p>Mammography is a specific type of low-dose x-ray imaging system used primarily to detect and diagnose breast disease in women. It is considered the gold standard for breast cancer screening because it can identify abnormal growth well before it can be felt by a physical exam.</p>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Conditions Diagnosed</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Breast cancer (even in earliest stages)</li>
              <li><i class="fa-solid fa-check-circle"></i> Calcifications and microcalcifications</li>
              <li><i class="fa-solid fa-check-circle"></i> Cysts and non-cancerous masses</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Benefits</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> The most effective method for early cancer detection</li>
              <li><i class="fa-solid fa-check-circle"></i> High-resolution digital imaging meaning shorter examination times</li>
              <li><i class="fa-solid fa-check-circle"></i> Highly focused, low-radiation process</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Preparation Instructions</h3>
            <p>Do not wear deodorant, talcum powder, or lotion under your arms or on your breasts on the day of the exam. Try to schedule your test when your breasts are least likely to be tender.</p>
          </div>
          ${getBookingForm('MAM')}
        </div>
      </div>
    </section>
`;

const xrContent = `
    <section class="page-hero">
      <div class="container relative z-10">
        <h1>Digital X-Ray</h1>
        <p>High clarity digital X-ray imaging for bones and chest.</p>
      </div>
    </section>
    <section class="content-section bg-light section-padding">
      <div class="container">
        <div class="service-detail-grid">
          <div class="reveal-left">
            <h2 class="section-title">Service Explanation</h2>
            <p>Digital X-Ray systems offer a significant advancement over traditional film X-rays. They produce highly clear images right away, limiting patient wait times and accelerating diagnostic turnarounds. This provides doctors with immediate clarity regarding bone trauma, arthritis, and pulmonary conditions.</p>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Conditions Diagnosed</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Bone fractures, infections, or arthritis</li>
              <li><i class="fa-solid fa-check-circle"></i> Lung conditions (Pneumonia, Tuberculosis, COPD)</li>
              <li><i class="fa-solid fa-check-circle"></i> Digestive tract issues</li>
              <li><i class="fa-solid fa-check-circle"></i> Enlarged heart conditions</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Benefits</h3>
            <ul class="content-list">
              <li><i class="fa-solid fa-check-circle"></i> Immediately available digital imaging</li>
              <li><i class="fa-solid fa-check-circle"></i> Easy electronic transferring to specialists</li>
              <li><i class="fa-solid fa-check-circle"></i> Minimal radiation exposure compared to older X-Ray machines</li>
            </ul>

            <h3 style="margin-top: 24px; margin-bottom: 12px">Preparation Instructions</h3>
            <p>Preparation is generally minimal. You may be required to remove any metal objects or jewelry covering the specific area being checked. A protective lead apron will be supplied to ensure your absolute safety during the brief scan.</p>
          </div>
          ${getBookingForm('XR')}
        </div>
      </div>
    </section>
`;

const outputDir = process.cwd();

fs.writeFileSync(path.join(outputDir, 'about.html'), buildPage('About Us', 'About Medha Diagnostic Center', aboutContent));
fs.writeFileSync(path.join(outputDir, 'radiology.html'), buildPage('Radiology Services', 'Advanced Radiology Services', radiologyContent));
fs.writeFileSync(path.join(outputDir, 'pathology.html'), buildPage('Pathology Lab', 'Central Diagnostic Laboratory', pathologyContent));
fs.writeFileSync(path.join(outputDir, 'reviews.html'), buildPage('Reviews', 'Patient Experiences', reviewsContent));
fs.writeFileSync(path.join(outputDir, 'contact.html'), buildPage('Contact Us', 'Visit Medha Diagnostic Center', contactContent));

fs.writeFileSync(path.join(outputDir, 'mri-scan.html'), buildPage('1.5 Tesla MRI Scan', '1.5 Tesla MRI Scan', mriContent));
fs.writeFileSync(path.join(outputDir, 'ct-scan.html'), buildPage('32 MS Ultra CT Scan', '32 MS Ultra CT Scan', ctContent));
fs.writeFileSync(path.join(outputDir, 'ultrasound.html'), buildPage('Ultrasound / Colour Doppler', 'Ultrasound / Colour Doppler', usContent));
fs.writeFileSync(path.join(outputDir, 'mammography.html'), buildPage('Mammography', 'Mammography Breast Screening', mamContent));
fs.writeFileSync(path.join(outputDir, 'x-ray.html'), buildPage('Digital X-Ray', 'Digital X-Ray', xrContent));

console.log('Successfully generated all requested pages.');
