/* preloader */
window.addEventListener('load', () => {
    setTimeout(() => { document.getElementById('preloader').classList.add('hide'); }, 900);
});

/* header scroll state */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => { header.classList.toggle('scrolled', window.scrollY > 20); });

/* mobile nav */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
function setNav(open) {
    navLinks.classList.toggle('active', open);
    navToggle.classList.toggle('active', open);
    navToggle.setAttribute('aria-expanded', String(open));
}
navToggle.addEventListener('click', () => setNav(!navLinks.classList.contains('active')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });

/* reveal on scroll */
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* button ripple */
document.querySelectorAll('[data-btn]').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const r = document.createElement('span');
        r.className = 'ripple';
        const rect = this.getBoundingClientRect();
        r.style.left = (e.clientX - rect.left - 10) + 'px';
        r.style.top = (e.clientY - rect.top - 10) + 'px';
        r.style.width = r.style.height = '20px';
        this.appendChild(r);
        setTimeout(() => r.remove(), 650);
    });
});

/* ============ DATA: PROJECTS ============ */
const projects = [
    {
        tag: 'Enterprise UI & Automation',

        title: 'SKIN CARE LIBRARY — Power Apps Interface',

        summary:
            'A responsive Power Apps interface designed to provide a seamless client experience over SharePoint-backed innovation data.',

        overview:
            'SKIN CARE LIBRARY is an enterprise application built to provide a more streamlined and user-friendly experience for interacting with innovation library data. I worked on the frontend experience and workflow integration, focusing on responsiveness, usability, and consistent interaction across devices.',

        problem:
            'The existing SharePoint-based experience required a more intuitive interface for client users. The goal was to provide a cleaner application experience while retaining the underlying SharePoint data and business workflows.',

        solution:
            'Designed and developed the frontend experience in Power Apps, replicating relevant SharePoint views within a more streamlined interface. I focused on responsive layouts, navigation, data presentation, and user interactions to make the application easier to use across desktop and mobile devices.',

        architecture:
            'The application uses Power Apps as the user-facing layer, SharePoint as the underlying data source, and Power Automate to support workflow-driven interactions and business processes.',

        stack: [
            'Power Apps',
            'Power Automate',
            'SharePoint',
            'Responsive UI'
        ],

        challenges:
            'Creating a responsive experience across different screen sizes while maintaining consistent layouts, data presentation, and interactions with SharePoint-backed information.',

        impact:
            'Created a more streamlined client-facing experience by bringing SharePoint-based views and workflow interactions into a responsive Power Apps interface.',

        contribution:
            'Owned the frontend implementation, responsive UI development, SharePoint view replication, and Power Automate workflow integration for the application.',

        confidential: true
    },
    {
        tag: 'Computer Vision',
        title: 'Computer Vision Inspection Suite',

        summary:
            'YOLO-based inspection systems for product quality, component verification, and tea-leaf classification across real-world industrial use cases.',

        overview:
            'Developed and evaluated YOLO-based computer vision solutions for multiple inspection and classification problems, working with custom image datasets, annotation workflows, model training, and object-detection inference.',

        problem:
            'Manual visual inspection can be inconsistent and time-consuming when products contain multiple components or when visual characteristics determine quality classification. The objective was to use computer vision to identify relevant objects and provide a more consistent inspection process.',

        solution:
            'Built custom YOLO-based object detection workflows for three different use cases: Himalayan packaged-water bottle inspection, Crompton product-box component verification, and Tata Tea leaf classification. The workflows involved dataset preparation, image annotation, model training, evaluation, and inference.',

        architecture:
            'Images were collected and prepared for the respective use cases, annotated with relevant object classes, and used to train YOLO models. The trained models were then evaluated on unseen images to identify and classify the required objects.',

        stack: [
            'Python',
            'YOLOv8',
            'OpenCV',
            'Computer Vision',
            'Image Annotation',
            'Google Colab',
            'Roboflow'
        ],

        challenges:
            'The main challenges involved creating consistent annotations, handling differences in object appearance and orientation, and ensuring that the models could distinguish visually similar objects across different real-world conditions.',

        impact:
            'The resulting computer vision workflows supported automated visual inspection and helped reduce dependence on manual verification for product and quality-related checks.',

        contribution:
            'Worked across dataset preparation, image annotation, YOLO model training, evaluation, and inspection logic for the different computer vision use cases.',

        confidential: true,

        useCases: [
            {
                title: 'Himalayan Water Bottle Inspection',

                description:
                    'Developed an object-detection workflow to inspect packaged water bottles and identify whether the bottle cap was properly sealed or unsealed.'
            },

            {
                title: 'Crompton Product Box Verification',

                description:
                    'Built a computer vision inspection workflow to identify whether required components such as the canopy, shackle, box, and down rod were present inside a product package. The objective was to reduce missing-component complaints and support faster verification when a customer reports an issue.'
            },

            {
                title: 'Tata Tea Leaf Classification',

                description:
                    'Worked on tea-leaf image annotation and classification based on visual characteristics. Mature leaves were categorized toward coarse tea powder, while fresh leaves and buds were associated with fine tea powder classification.'
            }
        ]
    },
    {
        tag: 'Machine Learning',
        title: 'Traffic Prediction — Uber Bengaluru',

        summary:
            'A machine learning project focused on predicting traffic patterns in Bengaluru using historical mobility and time-based data.',

        overview:
            'Developed a machine learning pipeline to analyze Bengaluru traffic patterns and predict traffic conditions using historical data. The project focused on exploratory data analysis, feature engineering, model development, and evaluation.',

        problem:
            'Traffic conditions in Bengaluru vary significantly based on time, location, day of the week, and other contextual factors. Understanding these patterns can help anticipate congestion and support better planning of routes and resources.',

        solution:
            'Prepared and explored historical traffic data, identified important temporal and traffic-related patterns, engineered predictive features, and trained machine learning models to estimate traffic conditions.',

        architecture:
            'The workflow follows a data-science pipeline: data preparation → exploratory data analysis → feature engineering → model training → model evaluation → prediction.',

        stack: [
            'Python',
            'Pandas',
            'NumPy',
            'Scikit-Learn',
            'Matplotlib',
            'Seaborn',
            'Jupyter'
        ],

        challenges:
            'Traffic data contains strong temporal patterns and variations in congestion. Handling these patterns while selecting meaningful predictive features and avoiding unnecessary noise was an important part of the modelling process.',

        impact:
            'Demonstrated the ability to take a real-world urban mobility problem from raw data and exploratory analysis through feature engineering, machine learning, and model evaluation.',

        contribution:
            'Handled data preparation, exploratory data analysis, feature engineering, model development, evaluation, and interpretation of the resulting predictions.',

        confidential: false
    },
    {
        tag: 'Applied AI',
        title: 'Crompton — AI Product Matching & Visual Intelligence',

        summary:
            'Applied AI workflows combining product image generation, visual understanding, and intelligent product matching for tender and product workflows.',

        overview:
            'Worked on an applied AI solution for Crompton focused on improving how product information and visual assets could be generated, interpreted, and matched against tender requirements.',

        problem:
            'Tender and product workflows can involve large amounts of product information that must be interpreted and matched accurately. Manual comparison can be repetitive and time-consuming, while product visuals may also need to be generated or standardized for downstream use.',

        solution:
            'Developed AI-assisted workflows for product matching and visual content generation. The solution combined product information with AI-based interpretation to identify relevant product matches and support faster handling of tender-related requirements.',

        architecture:
            'The workflow combines structured product information with AI processing for requirement interpretation, product matching, and visual generation. Outputs can then be reviewed and used by downstream business workflows.',

        stack: [
            'Python',
            'LLMs',
            'Generative AI',
            'Prompt Engineering',
            'Computer Vision',
            'Image Generation',
            'AI Agents'
        ],

        challenges:
            'The key challenge was making AI-generated outputs useful for real business workflows while maintaining consistency, relevance, and accuracy when matching product requirements against available product information.',

        impact:
            'Demonstrated how generative AI and intelligent matching can reduce repetitive manual effort in product and tender-related workflows while improving the speed of information discovery.',

        contribution:
            'Worked on the AI workflow design, prompt engineering, product-matching logic, and image-generation workflow while considering how the solution could fit into existing business processes.',

        confidential: true
    },

    {
        tag: 'Computer Vision & Deep Learning',

        title: 'Land Change Insights — Satellite Change Detection',

        summary:
            'A deep-learning application that compares satellite images captured at different times to identify and visualize land-cover changes.',

        overview:
            'Land Change Insights is an end-to-end computer vision project built to detect changes between two satellite images. Using a custom U-Net-style deep learning model trained on the LEVIR-CD+ dataset, the application generates a binary change mask and visualizes detected changes through an interactive Streamlit interface.',

        problem:
            'Identifying changes in land use and infrastructure from satellite imagery can require extensive manual comparison. Detecting meaningful differences between images captured at different times is challenging because of variations in buildings, surroundings, and image appearance.',

        solution:
            'Developed a PyTorch-based image segmentation pipeline that takes two satellite images as input and predicts a pixel-level change mask. Deployed the model through Streamlit, allowing users to upload image pairs, view detected changes, and inspect a red overlay highlighting predicted change regions.',

        architecture:
            'The pipeline follows an end-to-end workflow: satellite image pair input → preprocessing and resizing → custom U-Net-style model inference → binary change mask generation → overlay visualization → predicted changed-pixel percentage.',

        stack: [
            'Python',
            'PyTorch',
            'Deep Learning',
            'U-Net',
            'Image Segmentation',
            'OpenCV',
            'NumPy',
            'Streamlit',
            'LEVIR-CD+',
            'GitHub'
        ],

        challenges:
            'Handling class imbalance between changed and unchanged pixels was a major challenge. The initial baseline model struggled to identify the minority change class. I worked on addressing this imbalance and evaluating model performance using segmentation metrics such as IoU, Dice, precision, and recall.',

        impact:
            'Built and deployed an interactive satellite change-detection application. The model achieved a validation IoU of 0.5908 and Dice score of 0.7428. On the held-out test set, it achieved an IoU of 0.3733 and Dice score of 0.5436. The application makes pixel-level change predictions easier to inspect through visual overlays.',

        contribution:
            'Independently worked on dataset preparation, image preprocessing, model development, training, class-imbalance experimentation, evaluation, inference pipeline development, Streamlit integration, and deployment.',

        confidential: false,

        github: 'https://github.com/amali-Codes/satellite-change-detection',

        demo: 'https://land-change-insights.streamlit.app',

        image: 'assets/images/land-change-insights.png'
    },

    {
        tag: 'Generative AI & Full-Stack Development',

        title: 'AirAware — Urban Air Quality Assistant',

        summary:
            'An AI-powered urban air quality assistant combining real-time environmental data with personalized recommendations to help people make informed decisions about outdoor activities.',

        overview:
            'A full-stack application that brings live air-quality information and user-context-aware recommendations into one assistant.',

        problem:
            "Raw air-quality readings don't always explain how people should adapt their daily activities to their individual circumstances.",

        solution:
            'Integrates Open-Meteo air-quality data, personalized user profiles, and Gemini-powered recommendations, with a fallback mechanism when AI generation is unavailable.',

        architecture:
            'React and TypeScript frontend → FastAPI backend → Open-Meteo data integration → Pydantic profile validation → Gemini recommendation generation with fallback.',

        stack: [
            'Python',
            'FastAPI',
            'React',
            'TypeScript',
            'Gemini API',
            'Pydantic',
            'Open-Meteo',
            'Tailwind CSS'
        ],

        challenges:
            'Reliable LLM integration, handling model quota and capacity limitations, validating structured user profiles, and maintaining useful recommendations through fallback behavior.',

        impact:
            'Demonstrates an end-to-end AI application integrating live environmental data, backend APIs, LLM functionality, and personalized outputs.',

        contribution:
            'Full-stack development, API integration, profile schemas, AI recommendation integration, fallback handling, and backend testing.',

        confidential: false,

        github: 'https://github.com/amali-Codes/airaware'
    }


];

/* ============ PROJECT CARDS ============ */

function projectVisualIcon(index) {

    const visuals = [

        // 0 — SKIN CARE LIBRARY
        `
        <svg viewBox="0 0 420 220" class="project-svg" aria-hidden="true">

            <rect x="55" y="45" width="310" height="135" rx="18"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"/>

            <rect x="55" y="45" width="310" height="32" rx="18"
                  fill="currentColor"
                  opacity=".08"/>

            <circle cx="78" cy="61" r="4" fill="currentColor"/>
            <circle cx="93" cy="61" r="4" fill="currentColor"/>
            <circle cx="108" cy="61" r="4" fill="currentColor"/>

            <rect x="78" y="95" width="72" height="58" rx="10"
                  fill="currentColor" opacity=".10"/>

            <rect x="165" y="95" width="72" height="58" rx="10"
                  fill="currentColor" opacity=".10"/>

            <rect x="252" y="95" width="90" height="12" rx="6"
                  fill="currentColor" opacity=".22"/>

            <rect x="252" y="118" width="65" height="9" rx="4"
                  fill="currentColor" opacity=".12"/>

            <rect x="252" y="138" width="78" height="9" rx="4"
                  fill="currentColor" opacity=".12"/>

            <path d="M150 124h15"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"/>

            <path d="M237 124h15"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"/>

        </svg>
        `,

        // 1 — YOLO / Computer Vision
        `
        <svg viewBox="0 0 420 220" class="project-svg" aria-hidden="true">

            <rect x="62" y="42" width="296" height="138" rx="18"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"/>

            <rect x="98" y="73" width="92" height="76" rx="10"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"/>

            <rect x="225" y="65" width="90" height="90" rx="10"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"/>

            <path d="M98 88V73h15
                     M175 73h15v15
                     M98 134v15h15
                     M175 149h15v-15"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="4"
                  stroke-linecap="round"/>

            <path d="M225 80V65h15
                     M300 65h15v15
                     M225 140v15h15
                     M300 155h15v-15"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="4"
                  stroke-linecap="round"/>

            <circle cx="144" cy="111" r="18"
                    fill="currentColor"
                    opacity=".12"/>

            <circle cx="270" cy="110" r="22"
                    fill="currentColor"
                    opacity=".12"/>

            <path d="M138 111l5 5 9-12"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>

            <path d="M264 110l5 5 10-13"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>

            <rect x="110" y="157" width="68" height="7" rx="3"
                  fill="currentColor" opacity=".15"/>

            <rect x="238" y="164" width="65" height="7" rx="3"
                  fill="currentColor" opacity=".15"/>

        </svg>
        `,

        // 2 — Traffic Prediction
        `
        <svg viewBox="0 0 420 220" class="project-svg" aria-hidden="true">

            <path d="M55 170
                     C100 145 115 155 150 125
                     S205 82 235 105
                     S285 145 315 105
                     S355 65 370 50"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="4"
                  stroke-linecap="round"/>

            <circle cx="150" cy="125" r="7"
                    fill="currentColor"/>

            <circle cx="235" cy="105" r="7"
                    fill="currentColor"/>

            <circle cx="315" cy="105" r="7"
                    fill="currentColor"/>

            <path d="M55 180h320"
                  stroke="currentColor"
                  stroke-width="2"
                  opacity=".25"/>

            <path d="M75 180v-8
                     M125 180v-8
                     M175 180v-8
                     M225 180v-8
                     M275 180v-8
                     M325 180v-8"
                  stroke="currentColor"
                  stroke-width="2"
                  opacity=".2"/>

            <path d="M285 88
                     C315 65 345 48 370 50"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-dasharray="6 6"
                  opacity=".65"/>

            <path d="M360 42l10 8-11 5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>

            <rect x="70" y="55" width="62" height="30" rx="8"
                  fill="currentColor"
                  opacity=".08"/>

            <circle cx="86" cy="70" r="5"
                    fill="currentColor"
                    opacity=".45"/>

            <rect x="98" y="65" width="24" height="6" rx="3"
                  fill="currentColor"
                  opacity=".2"/>

        </svg>
        `,

        // 3 — Crompton AI Product Matching
        `
        <svg viewBox="0 0 420 220" class="project-svg" aria-hidden="true">

            <rect x="55" y="55" width="105" height="115" rx="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"/>

            <rect x="260" y="55" width="105" height="115" rx="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"/>

            <rect x="80" y="80" width="55" height="42" rx="8"
                  fill="currentColor"
                  opacity=".10"/>

            <rect x="285" y="80" width="55" height="42" rx="8"
                  fill="currentColor"
                  opacity=".10"/>

            <path d="M105 122v20"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"/>

            <path d="M310 122v20"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"/>

            <path d="M160 112h100"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"/>

            <path d="M194 101l12 11-12 11
                     M226 101l-12 11 12 11"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>

            <circle cx="210" cy="62" r="22"
                    fill="currentColor"
                    opacity=".08"/>

            <path d="M200 62l7 7 13-15"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>

            <rect x="80" y="140" width="55" height="7" rx="3"
                  fill="currentColor"
                  opacity=".15"/>

            <rect x="285" y="140" width="55" height="7" rx="3"
                  fill="currentColor"
                  opacity=".15"/>

        </svg>
        `,

        // 4 — Land Change Insights (uses card background image)
        '',

        // 5 — AirAware — Urban Air Quality Assistant
        `
        <svg viewBox="0 0 420 220" class="project-svg" aria-hidden="true">
            <defs>
                <linearGradient id="airBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#0B222C" stop-opacity="0.92"/>
                    <stop offset="55%" stop-color="#10323E" stop-opacity="0.88"/>
                    <stop offset="100%" stop-color="#0C2630" stop-opacity="0.95"/>
                </linearGradient>
                <linearGradient id="airGaugeArc" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#6EE7B7"/>
                    <stop offset="55%" stop-color="#2DD4BF"/>
                    <stop offset="100%" stop-color="#E7C89B"/>
                </linearGradient>
                <linearGradient id="airFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#2DD4BF" stop-opacity="0.08"/>
                    <stop offset="50%" stop-color="#99F6E4" stop-opacity="0.55"/>
                    <stop offset="100%" stop-color="#E7C89B" stop-opacity="0.18"/>
                </linearGradient>
                <radialGradient id="airCenterGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#2DD4BF" stop-opacity="0.22"/>
                    <stop offset="70%" stop-color="#2DD4BF" stop-opacity="0.05"/>
                    <stop offset="100%" stop-color="#2DD4BF" stop-opacity="0"/>
                </radialGradient>
            </defs>

            <!-- Dashboard backdrop -->
            <rect x="6" y="6" width="408" height="208" rx="14"
                  fill="url(#airBgGrad)"
                  stroke="rgba(94, 234, 212, 0.16)"
                  stroke-width="1.2"/>

            <circle cx="210" cy="112" r="88" fill="url(#airCenterGlow)"/>

            <!-- Minimal urban skyline silhouette -->
            <g fill="#15414E" opacity="0.55">
                <rect x="16" y="170" width="20" height="40" rx="2"/>
                <rect x="40" y="156" width="24" height="54" rx="2"/>
                <rect x="68" y="176" width="18" height="34" rx="2"/>
                <rect x="90" y="148" width="26" height="62" rx="2"/>
                <rect x="120" y="166" width="20" height="44" rx="2"/>
                <rect x="144" y="178" width="18" height="32" rx="2"/>
                <rect x="258" y="174" width="20" height="36" rx="2"/>
                <rect x="282" y="154" width="24" height="56" rx="2"/>
                <rect x="310" y="164" width="22" height="46" rx="2"/>
                <rect x="336" y="146" width="26" height="64" rx="2"/>
                <rect x="366" y="162" width="20" height="48" rx="2"/>
                <rect x="390" y="175" width="16" height="35" rx="2"/>
            </g>

            <!-- Subtle skyline window accents -->
            <g fill="#99F6E4" opacity="0.18">
                <rect x="46" y="164" width="4" height="3" rx="1"/>
                <rect x="54" y="164" width="4" height="3" rx="1"/>
                <rect x="46" y="172" width="4" height="3" rx="1"/>
                <rect x="97" y="156" width="4" height="3" rx="1"/>
                <rect x="105" y="156" width="4" height="3" rx="1"/>
                <rect x="97" y="164" width="4" height="3" rx="1"/>
                <rect x="289" y="162" width="4" height="3" rx="1"/>
                <rect x="297" y="162" width="4" height="3" rx="1"/>
                <rect x="343" y="154" width="4" height="3" rx="1"/>
                <rect x="351" y="154" width="4" height="3" rx="1"/>
                <rect x="343" y="162" width="4" height="3" rx="1"/>
            </g>

            <!-- Subtle airflow curves -->
            <path d="M12 152 C68 134, 114 162, 162 146"
                  fill="none" stroke="url(#airFlowGrad)" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M258 146 C306 130, 352 158, 408 138"
                  fill="none" stroke="url(#airFlowGrad)" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M18 58 C78 44, 120 70, 158 56"
                  fill="none" stroke="#5EEAD4" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.32" stroke-linecap="round"/>
            <path d="M262 56 C304 70, 348 44, 402 58"
                  fill="none" stroke="#E7C89B" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.28" stroke-linecap="round"/>

            <!-- Floating atmospheric particles -->
            <circle cx="136" cy="54" r="2.2" fill="#99F6E4" opacity="0.65"/>
            <circle cx="150" cy="44" r="1.4" fill="#E7C89B" opacity="0.60"/>
            <circle cx="274" cy="48" r="2.0" fill="#5EEAD4" opacity="0.55"/>
            <circle cx="290" cy="60" r="1.5" fill="#E7C89B" opacity="0.50"/>
            <circle cx="138" cy="146" r="2.4" fill="#6EE7B7" opacity="0.55"/>
            <circle cx="282" cy="144" r="2.2" fill="#99F6E4" opacity="0.55"/>
            <circle cx="384" cy="142" r="1.8" fill="#E7C89B" opacity="0.45"/>

            <!-- Top-left LIVE DATA pill -->
            <rect x="18" y="16" width="98" height="24" rx="12"
                  fill="rgba(10, 32, 41, 0.85)"
                  stroke="rgba(110, 231, 183, 0.30)"
                  stroke-width="1"/>
            <circle cx="31" cy="28" r="5.5" fill="#6EE7B7" opacity="0.24"/>
            <circle cx="31" cy="28" r="2.8" fill="#6EE7B7"/>
            <text x="42" y="31.5"
                  fill="#CCFBF1"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="9.5"
                  font-weight="700"
                  letter-spacing="0.8">LIVE DATA</text>

            <!-- Top-right AI INSIGHTS pill -->
            <rect x="292" y="16" width="110" height="24" rx="12"
                  fill="rgba(10, 32, 41, 0.85)"
                  stroke="rgba(231, 200, 155, 0.34)"
                  stroke-width="1"/>
            <path d="M307 22.5 L308.4 26.6 L312.5 28 L308.4 29.4 L307 33.5 L305.6 29.4 L301.5 28 L305.6 26.6 Z"
                  fill="#E7C89B"/>
            <text x="319" y="31.5"
                  fill="#F3DFC1"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="9.5"
                  font-weight="700"
                  letter-spacing="0.7">AI INSIGHTS</text>

            <!-- Connector lines from side cards to central gauge -->
            <path d="M122 102 H144" stroke="#5EEAD4" stroke-width="1" stroke-dasharray="3 3" opacity="0.32"/>
            <path d="M276 102 H298" stroke="#5EEAD4" stroke-width="1" stroke-dasharray="3 3" opacity="0.32"/>

            <!-- Left PM2.5 environmental card -->
            <rect x="18" y="72" width="104" height="60" rx="11"
                  fill="rgba(9, 28, 36, 0.84)"
                  stroke="rgba(94, 234, 212, 0.24)"
                  stroke-width="1"/>
            <text x="29" y="90"
                  fill="#99F6E4"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="10"
                  font-weight="700"
                  letter-spacing="0.8">PM2.5</text>
            <circle cx="107" cy="86" r="2.6" fill="#E7C89B"/>
            <text x="29" y="110"
                  fill="#F8FAFC"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="16"
                  font-weight="700">43.6</text>
            <text x="67" y="110"
                  fill="#94A3B8"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="9"
                  font-weight="500">µg/m³</text>
            <rect x="29" y="119" width="24" height="3.5" rx="1.75" fill="#6EE7B7"/>
            <rect x="56" y="119" width="24" height="3.5" rx="1.75" fill="#2DD4BF"/>
            <rect x="83" y="119" width="26" height="3.5" rx="1.75" fill="#E7C89B"/>

            <!-- Right AIRFLOW / advisory card -->
            <rect x="298" y="72" width="104" height="60" rx="11"
                  fill="rgba(9, 28, 36, 0.84)"
                  stroke="rgba(94, 234, 212, 0.24)"
                  stroke-width="1"/>
            <text x="309" y="90"
                  fill="#99F6E4"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="9.5"
                  font-weight="700"
                  letter-spacing="0.8">AIRFLOW</text>
            <path d="M309 114 L324 106 L339 110 L355 98 L371 102 L388 93"
                  fill="none"
                  stroke="#5EEAD4"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
            <circle cx="388" cy="93" r="3" fill="#E7C89B"/>
            <rect x="309" y="119" width="44" height="3.5" rx="1.75" fill="rgba(94, 234, 212, 0.35)"/>
            <rect x="357" y="119" width="32" height="3.5" rx="1.75" fill="rgba(231, 200, 155, 0.45)"/>

            <!-- Prominent center circular AQI gauge -->
            <circle cx="210" cy="112" r="63"
                    fill="none"
                    stroke="#5EEAD4"
                    stroke-width="1"
                    stroke-dasharray="2 5"
                    opacity="0.30"/>

            <circle cx="210" cy="112" r="41"
                    fill="#081C24"
                    stroke="rgba(94, 234, 212, 0.24)"
                    stroke-width="1.2"/>

            <!-- Gauge background track (250-deg sweep) -->
            <path d="M167.4 141.8 A52 52 0 1 1 252.6 141.8"
                  fill="none"
                  stroke="#15404B"
                  stroke-width="9"
                  stroke-linecap="round"/>

            <!-- Gauge active arc (~62% for US AQI 121) -->
            <path d="M167.4 141.8 A52 52 0 0 1 236 67"
                  fill="none"
                  stroke="url(#airGaugeArc)"
                  stroke-width="9"
                  stroke-linecap="round"/>

            <!-- Gauge indicator marker -->
            <circle cx="236" cy="67" r="7.5" fill="#E7C89B" opacity="0.28"/>
            <circle cx="236" cy="67" r="4" fill="#F3DFC1"/>

            <!-- Central AQI readout -->
            <circle cx="210" cy="86" r="2.6" fill="#E7C89B"/>
            <text x="210" y="116"
                  fill="#F8FAFC"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="30"
                  font-weight="700"
                  text-anchor="middle">121</text>
            <text x="210" y="134"
                  fill="#99F6E4"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="10"
                  font-weight="700"
                  letter-spacing="1.4"
                  text-anchor="middle">US AQI</text>

            <!-- Bottom status badge -->
            <rect x="155" y="176" width="110" height="20" rx="10"
                  fill="rgba(9, 28, 36, 0.90)"
                  stroke="rgba(231, 200, 155, 0.30)"
                  stroke-width="1"/>
            <text x="210" y="189.5"
                  fill="#E7C89B"
                  font-family="'Space Grotesk', Inter, sans-serif"
                  font-size="8.5"
                  font-weight="700"
                  letter-spacing="0.9"
                  text-anchor="middle">MODERATE AQI</text>
        </svg>
        `
    ];

    return visuals[index] || visuals[0];
}

function projectVisualLabel(index) {

    const labels = [
        'Power Apps  •  SharePoint  •  Automation',
        'YOLO  •  Detection  •  Inspection',
        'Forecasting  •  Traffic  •  Prediction',
        'AI Matching  •  Product Images  •  Generation',
        'U-Net  •  Change Detection  •  Satellite',
        'Air Quality  •  Gemini AI  •  Personalization'
    ];

    return labels[index] || '';
}
const grid = document.getElementById('projGrid');

projects.forEach((project, index) => {

    const card = document.createElement('div');

    card.className =
        'proj-card reveal' +
        (index % 2 ? ' reveal-delay-1' : '');

    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Open case study: ' + project.title);

    card.innerHTML = `


<!-- Project Visual -->
<div class="proj-thumb project-visual project-${index}">

    <div class="visual-grid"></div>

    <div class="visual-orb orb-one"></div>
    <div class="visual-orb orb-two"></div>

    <div class="visual-content">
        <div class="visual-icon">
            ${projectVisualIcon(index)}
        </div>
    </div>

    <div class="visual-index">
        ${String(index + 1).padStart(2, '0')}
    </div>

</div>


        <!-- Project Content -->
        <div class="proj-body">

            <div class="project-meta">

                <span class="project-type">
                    ${project.tag}
                </span>

                ${project.confidential
            ? `
                            <span class="confidential-badge">
                                <span class="lock-dot"></span>
                                Client Project
                            </span>
                        `
            : `
                            <span class="public-badge">
                                Personal Project
                            </span>
                        `
        }

            </div>


            <h3>
                ${project.title}
            </h3>


            <p>
                ${project.summary}
            </p>


            <!-- Technology Stack -->
            <div class="proj-stack">

                ${project.stack
            .slice(0, 4)
            .map(skill => `
                        <span>${skill}</span>
                    `)
            .join('')}

                ${project.stack.length > 4
            ? `
                            <span class="stack-more">
                                +${project.stack.length - 4}
                            </span>
                        `
            : ''
        }

            </div>


            <!-- CTA -->
            <div class="proj-footer">

                <span class="proj-more">

                    View case study

                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round">

                        <path d="M5 12h14"/>
                        <path d="M13 5l7 7-7 7"/>

                    </svg>

                </span>

                <span class="proj-arrow">
                    ↗
                </span>

            </div>

        </div>
    `;


    /* Open case study */

    card.addEventListener('click', () => {
        openModal(project);
    });

    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openModal(project);
        }
    });


    grid.appendChild(card);

    io.observe(card);

});
/* ============ PROJECT MODAL ============ */

const overlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');

let lastFocused = null;

function openModal(project) {

    lastFocused = document.activeElement;

    /* hero artwork: project image if it has one, otherwise the default dark gradient */
    const heroBg = project.image
        ? `linear-gradient(rgba(16,24,39,.10), rgba(16,24,39,.30)), url('${project.image}') center/cover no-repeat`
        : `radial-gradient(circle at 75% 20%, rgba(37,99,235,.35), transparent 40%), linear-gradient(135deg, #101827, #172B4D)`;

    modalContent.innerHTML = `

        <!-- Close Button -->
        <button
            class="modal-close"
            id="modalClose"
            aria-label="Close project case study">
            ✕
        </button>


        <div
    class="modal-hero ${projects.indexOf(project) === 5 ? 'airaware-modal-hero' : ''}"
    style="background:${heroBg};">

    ${projects.indexOf(project) === 5
            ? `<div class="airaware-modal-art">${projectVisualIcon(5)}</div>`
            : ''
        }

    <span class="tag">
        ${project.tag}
    </span>

</div>


        <!-- Title -->
        <h3>${project.title}</h3>

        <div class="modal-sub">
            ${project.tag}
        </div>


        <!-- Live demo / source buttons -->
        ${(project.demo || project.github)
            ? `
                    <div class="modal-actions">
                        ${project.demo ? `<a class="btn btn-primary" href="${project.demo}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
                        ${project.github ? `<a class="btn btn-outline" href="${project.github}" target="_blank" rel="noopener noreferrer">View Code ↗</a>` : ''}
                    </div>
                `
            : ''
        }


        <!-- Overview -->
        <div class="modal-section">
            <h4>Overview</h4>
            <p>${project.overview}</p>
        </div>


        <!-- Business Problem -->
        <div class="modal-section">
            <h4>Business Problem</h4>
            <p>${project.problem}</p>
        </div>


        <!-- Solution -->
        <div class="modal-section">
            <h4>Solution</h4>
            <p>${project.solution}</p>
        </div>


        <!-- Computer Vision Use Cases -->
        ${project.useCases
            ? `
                    <div class="modal-section">

                        <h4>Computer Vision Use Cases</h4>

                        <div class="project-usecases">

                            ${project.useCases.map((useCase, i) => `
                                <div class="usecase-card">

                                    <div class="usecase-number">
                                        ${i + 1}
                                    </div>

                                    <div class="usecase-content">

                                        <h5>
                                            ${useCase.title}
                                        </h5>

                                        <p>
                                            ${useCase.description}
                                        </p>

                                    </div>

                                </div>
                            `).join('')}

                        </div>

                    </div>
                `
            : ''
        }


        <!-- Architecture -->
        <div class="modal-section">
            <h4>Architecture</h4>
            <p>${project.architecture}</p>
        </div>


        <!-- My Contribution -->
        <div class="modal-section">
            <h4>My Contribution</h4>
            <p>${project.contribution}</p>
        </div>


        <!-- Technology Stack -->
        <div class="modal-section">

            <h4>Technology Stack</h4>

            <div class="chips">
    ${project.stack.map(s => {
            if (s === 'Streamlit') {
                return `<a class="chip" href="${project.demo}" target="_blank" rel="noopener noreferrer">${s} ↗</a>`;
            }

            if (s === 'GitHub') {
                return `<a class="chip" href="${project.github}" target="_blank" rel="noopener noreferrer">${s} ↗</a>`;
            }

            return `<span class="chip">${s}</span>`;
        }).join('')}
</div>

        </div>


        <!-- Challenges -->
        <div class="modal-section">
            <h4>Challenges</h4>
            <p>${project.challenges}</p>
        </div>


        <!-- Business Impact -->
        <div class="modal-section">
            <h4>Business Impact</h4>
            <p>${project.impact}</p>
        </div>


        <!-- Confidentiality Notice -->
        ${project.confidential
            ? `
                    <div class="modal-confidential">

                        <div class="confidential-title">
                            Client Project
                        </div>

                        <p>
                            This project was developed as part of
                            a client engagement. Source code,
                            screenshots, and proprietary
                            implementation details are not
                            publicly available due to
                            confidentiality.
                        </p>

                    </div>
                `
            : ''
        }

    `;


    /* Open Modal */

    overlay.classList.add('active');
    overlay.scrollTop = 0;

    document.body.style.overflow = 'hidden';


    /* Close Button */

    const closeButton =
        document.getElementById('modalClose');

    if (closeButton) {
        closeButton.addEventListener(
            'click',
            closeModal
        );
        closeButton.focus();
    }

}


/* ============ CLOSE MODAL ============ */

function closeModal() {

    if (!overlay.classList.contains('active')) return;

    overlay.classList.remove('active');

    document.body.style.overflow = '';

    if (lastFocused && lastFocused.focus) {
        lastFocused.focus();
        lastFocused = null;
    }

}


/* ============ CLOSE ON OUTSIDE CLICK ============ */

overlay.addEventListener('click', (event) => {

    if (event.target === overlay) {
        closeModal();
    }

});


/* ============ CLOSE WITH ESCAPE ============ */

document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {
        closeModal();
    }

});
/* ============ DATA: CERTIFICATIONS ============ */

const certs = [

    {
        org: "Skill India • NSDC • upGrad",
        name: "Data Science & AI (Plus)",
        issued: "Issued Jun 2026",
        credential: "u0dah0u81lig2onn",
        skills: ["AI", "Data Science", "Gen AI"],
        link: "https://drive.google.com/file/d/1qYuycoRZlAA-Fl-y3HlR53BRnHa9MmIC/view?usp=sharing",
        icon: "ai"
    },

    {
        org: "upGrad Campus",
        name: "Professional Certificate in AI & Data Science",
        issued: "Issued Nov 2024",
        credential: "aad367c1-e737-45ac-a230-0142eebb671c",
        skills: ["Python", "Machine Learning", "Deep Learning"],
        link: "https://drive.google.com/file/d/1UlcfDosdPz_FvDCBkjuODt0c_tZc1ibh/view?usp=sharing",
        icon: "data"
    },

    {
        org: "McKinsey & Company",
        name: "McKinsey.org Forward Program",
        issued: "Issued Dec 2025",
        credential: "Credly Badge",
        skills: ["Leadership", "Problem Solving", "Communication"],
        link: "https://www.credly.com/badges/7c3aba45-829d-406f-b76f-71b836afec77/public_url",
        icon: "mckinsey"
    },

    {
        org: "upGrad Campus",
        // TODO: this link is identical to the "Professional Certificate in AI & Data Science" card above. Replace it with the correct file.
        name: "Microsoft + upGrad Certificate",
        issued: "Issued Aug 2025",
        credential: "0d80c1c3-2ee8-4ef9-83d6-1648e6c47606",
        skills: ["Microsoft AI", "Data Science", "Career Essentials"],
        link: "https://drive.google.com/file/d/1UlcfDosdPz_FvDCBkjuODt0c_tZc1ibh/view?usp=sharing",
        icon: "microsoft"
    },

    {
        org: "Google Cloud Skills Boost",
        name: "Google AI Learning Journey",
        issued: "Issued 2025",
        credential: "2025H2S04GENAI-A1300145",
        skills: ["Gemini", "Vertex AI", "Prompt Engineering", "RAG"],
        link: "https://www.credly.com/badges/a4316160-1b8a-4c14-9454-2a59fed2d162/public_url",
        icon: "google"
    },

    {
        org: "Google",
        name: "Foundations of Digital Marketing & E-Commerce",
        issued: "Issued Sep 2022",
        credential: "Google Career Certificate",
        skills: ["Digital Marketing", "E-Commerce"],
        icon: "marketing"
    },

    {
        org: "Ethnus",
        name: "MERN Full Stack Development",
        issued: "Issued Mar 2022",
        credential: "PLWDHXST",
        skills: ["MongoDB", "Express", "React", "Node.js"],
        link: "https://drive.google.com/file/d/1lRK4zX-aUVJOCHqdJ0rpn4qt_Nh38g52/view?usp=sharing",
        icon: "mern"
    }

];


/* ============ CERTIFICATION ICONS ============ */

function certIcon(type) {

    const icons = {

        ai: `
            <svg viewBox="0 0 24 24" width="24" height="24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.6"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M12 3v3"/>
                <path d="M12 18v3"/>
                <path d="M3 12h3"/>
                <path d="M18 12h3"/>
                <rect x="6" y="6" width="12" height="12" rx="3"/>
                <circle cx="10" cy="11" r="1"/>
                <circle cx="14" cy="11" r="1"/>
                <path d="M9 15h6"/>
            </svg>
        `,

        data: `
            <svg viewBox="0 0 24 24" width="24" height="24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.6"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M4 19V5"/>
                <path d="M4 19h16"/>
                <rect x="7" y="12" width="3" height="5" rx="1"/>
                <rect x="12" y="9" width="3" height="8" rx="1"/>
                <rect x="17" y="6" width="3" height="11" rx="1"/>
            </svg>
        `,

        mckinsey: `
            <svg viewBox="0 0 24 24" width="24" height="24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.6"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M5 19V8"/>
                <path d="M5 8l7-4 7 4"/>
                <path d="M9 19v-6h6v6"/>
                <path d="M3 19h18"/>
            </svg>
        `,

        microsoft: `
            <svg viewBox="0 0 24 24" width="24" height="24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.6">
                <rect x="4" y="4" width="7" height="7"/>
                <rect x="13" y="4" width="7" height="7"/>
                <rect x="4" y="13" width="7" height="7"/>
                <rect x="13" y="13" width="7" height="7"/>
            </svg>
        `,

        google: `
            <svg viewBox="0 0 24 24" width="24" height="24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.6"
                 stroke-linecap="round">
                <circle cx="12" cy="12" r="8"/>
                <path d="M12 4v8h8"/>
            </svg>
        `,

        marketing: `
            <svg viewBox="0 0 24 24" width="24" height="24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.6"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M4 19V9"/>
                <path d="M10 19V5"/>
                <path d="M16 19v-7"/>
                <path d="M22 19V3"/>
            </svg>
        `,

        mern: `
            <svg viewBox="0 0 24 24" width="24" height="24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.6"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M8 5L3 12l5 7"/>
                <path d="M16 5l5 7-5 7"/>
                <path d="M14 4l-4 16"/>
            </svg>
        `
    };

    return icons[type] || icons.ai;
}


/* ============ RENDER CERTIFICATIONS ============ */

const certGrid = document.getElementById('certGrid');

certs.forEach((c, i) => {

    const el = document.createElement('div');

    el.className =
        'cert-card reveal' +
        (
            i % 3 === 1
                ? ' reveal-delay-1'
                : i % 3 === 2
                    ? ' reveal-delay-2'
                    : ''
        );

    el.innerHTML = `
        <div class="cert-badge">
            ${certIcon(c.icon)}
        </div>

        <h4>${c.name}</h4>

        <div class="cert-org">${c.org}</div>

        <div class="cert-date">
            ${c.issued}
        </div>

        <div class="cert-id">
            Credential ID: ${c.credential}
        </div>

        <div class="cert-skills">
            ${c.skills
            .map(skill => `<span class="cert-chip">${skill}</span>`)
            .join("")}
        </div>

        ${c.link
            ? `
                    <div class="cert-footer">
                        <a
                            href="${c.link}"
                            class="cert-link"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View Credential ↗
                        </a>
                    </div>
                `
            : ''
        }
    `;

    certGrid.appendChild(el);

    io.observe(el);

});
/* ============ DATA: SKILLS ============ */


const iconPaths = {

    python: `
        <path d="M12 3c-4.5 0-4.5 2-4.5 3.5v2h9V6.5C16.5 5 16.5 3 12 3Z"/>
        <path d="M7.5 8.5H6c-1.7 0-3 1.3-3 3v2c0 1.7 1.3 3 3 3h2"/>
        <path d="M16.5 15.5H18c1.7 0 3-1.3 3-3v-2c0-1.7-1.3-3-3-3h-2"/>
        <path d="M7.5 15.5v2c0 1.5 0 3.5 4.5 3.5s4.5-2 4.5-3.5v-2"/>
        <circle cx="10" cy="6" r=".7" fill="currentColor"/>
        <circle cx="14" cy="18" r=".7" fill="currentColor"/>
    `,

    sql: `
        <ellipse cx="12" cy="6" rx="7" ry="3"/>
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/>
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>
    `,

    tf: `
        <path d="M4 5h16"/>
        <path d="M12 5v15"/>
        <path d="M8 9h8"/>
    `,

    pytorch: `
        <circle cx="12" cy="12" r="7"/>
        <path d="M12 5V2"/>
        <circle cx="17" cy="7" r="1"/>
        <path d="M12 12l4-4"/>
    `,

    sklearn: `
        <path d="M5 18c2-4 4-8 7-12"/>
        <path d="M11 18c2-4 4-8 7-12"/>
        <circle cx="5" cy="18" r="2"/>
        <circle cx="19" cy="6" r="2"/>
    `,

    yolo: `
        <rect x="4" y="4" width="16" height="16" rx="3"/>
        <path d="M8 9h8"/>
        <path d="M8 13h5"/>
        <path d="M8 17h8"/>
    `,

    opencv: `
        <circle cx="8" cy="12" r="4"/>
        <circle cx="16" cy="7" r="4"/>
        <circle cx="16" cy="17" r="4"/>
    `,

    ocr: `
        <path d="M5 4H3v4"/>
        <path d="M19 4h2v4"/>
        <path d="M5 20H3v-4"/>
        <path d="M19 20h2v-4"/>
        <path d="M7 9h10"/>
        <path d="M7 13h7"/>
        <path d="M7 17h10"/>
    `,

    llm: `
        <rect x="4" y="5" width="16" height="14" rx="3"/>
        <path d="M8 10h8"/>
        <path d="M8 14h5"/>
        <path d="M12 19v2"/>
    `,

    prompt: `
        <path d="M4 5h16v12H4z"/>
        <path d="M8 9h8"/>
        <path d="M8 13h5"/>
        <path d="M12 17v4"/>
    `,

    django: `
        <path d="M7 4h5v12c0 2-1 4-4 4"/>
        <path d="M12 8h5"/>
        <path d="M16 4v16"/>
    `,

    fastapi: `
        <path d="M12 3l8 16H4L12 3Z"/>
        <path d="M12 8v6"/>
        <circle cx="12" cy="17" r=".7" fill="currentColor"/>
    `,

    rest: `
        <circle cx="7" cy="12" r="3"/>
        <circle cx="17" cy="12" r="3"/>
        <path d="M10 12h4"/>
    `,

    powerapps: `
        <rect x="4" y="4" width="16" height="16" rx="3"/>
        <path d="M8 8h8v8H8z"/>
        <path d="M8 12h8"/>
    `,

    automate: `
        <path d="M4 7h10"/>
        <path d="M12 4l3 3-3 3"/>
        <path d="M20 17H10"/>
        <path d="M12 14l-3 3 3 3"/>
    `,

    sharepoint: `
        <rect x="4" y="5" width="16" height="14" rx="2"/>
        <path d="M8 9h8"/>
        <path d="M8 13h5"/>
        <path d="M8 16h8"/>
    `,

    git: `
        <path d="M5 5l14 14"/>
        <circle cx="5" cy="5" r="2"/>
        <circle cx="19" cy="19" r="2"/>
        <circle cx="12" cy="12" r="2"/>
    `,

    github: `
        <path d="M12 3a9 9 0 0 0-3 17v-3c-2 0-3-1-3-3"/>
        <path d="M9 17c3 1 6 1 6-3v-2c1-.5 2-2 2-3"/>
        <path d="M8 7c1-1 2-1 4-1s3 0 4 1"/>
    `,

    gcloud: `
        <path d="M7 18a5 5 0 1 1 1-9 6 6 0 0 1 10 4"/>
        <path d="M15 13h5"/>
    `,

    powerbi: `
        <path d="M5 19V9"/>
        <path d="M10 19V5"/>
        <path d="M15 19v-7"/>
        <path d="M20 19V3"/>
    `,

    jupyter: `
        <circle cx="12" cy="12" r="3"/>
        <circle cx="12" cy="4" r="1"/>
        <circle cx="12" cy="20" r="1"/>
        <circle cx="4" cy="12" r="1"/>
        <circle cx="20" cy="12" r="1"/>
    `,

    roboflow: `
        <path d="M6 7h12v10H6z"/>
        <circle cx="9" cy="11" r="1"/>
        <circle cx="15" cy="11" r="1"/>
        <path d="M9 15h6"/>
    `
};


function icon(name) {

    return `
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
        >
            ${iconPaths[name] || ''}
        </svg>
    `;
}


/* ============ SKILL CATEGORIES ============ */

const skillCats = [

    {
        title: 'Programming & Data',
        items: [
            ['Python', 'python'],
            ['SQL', 'sql'],
        ]
    },

    {
        title: 'Machine Learning & AI',
        items: [
            ['TensorFlow', 'tf'],
            ['PyTorch', 'pytorch'],
            ['Scikit-Learn', 'sklearn']
        ]
    },

    {
        title: 'Computer Vision & NLP',
        items: [
            ['YOLO', 'yolo'],
            ['OpenCV', 'opencv'],
            ['OCR', 'ocr'],
            ['LLMs', 'llm'],
            ['Prompt Engineering', 'prompt']
        ]
    },

    {
        title: 'Backend & APIs',
        items: [
            ['Django', 'django'],
            ['FastAPI', 'fastapi'],
            ['REST APIs', 'rest']
        ]
    },

    {
        title: 'Power Platform',
        items: [
            ['Power Apps', 'powerapps'],
            ['Power Automate', 'automate'],
            ['SharePoint', 'sharepoint']
        ]
    },

    {
        title: 'Cloud, BI & Tools',
        items: [
            ['Git', 'git'],
            ['GitHub', 'github'],
            ['Google Cloud', 'gcloud'],
            ['Power BI', 'powerbi'],
            ['Jupyter', 'jupyter'],
            ['Roboflow', 'roboflow']
        ]
    }

];


/* ============ ANIMATED TECHNOLOGY LOGOS ============ */

const techLogos = [
    { name: 'Python', slug: 'python' },
    { name: 'TensorFlow', slug: 'tensorflow' },
    { name: 'PyTorch', slug: 'pytorch' },
    { name: 'Scikit-learn', slug: 'scikitlearn' },
    { name: 'OpenCV', slug: 'opencv' },
    { name: 'Django', slug: 'django' },
    { name: 'FastAPI', slug: 'fastapi' },
    { name: 'Git', slug: 'git' },
    { name: 'GitHub', slug: 'github' },
    { name: 'Google Cloud', slug: 'googlecloud' },
    { name: 'Power BI', slug: 'microsoft' },
    { name: 'Jupyter', slug: 'jupyter' },
    { name: 'Roboflow', slug: 'roboflow' }
];

const logoTracks = [
    document.getElementById('techTrackOne'),
    document.getElementById('techTrackTwo')
];


function createTechLogo(tech) {
    const logo = tech.slug === 'microsoft'
        ? `
            <svg class="microsoft-mark" viewBox="0 0 24 24"
                 xmlns="http://www.w3.org/2000/svg"
                 aria-label="Microsoft logo">
                <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
                <rect x="13" y="1" width="10" height="10" fill="#7FBA00"/>
                <rect x="1" y="13" width="10" height="10" fill="#00A4EF"/>
                <rect x="13" y="13" width="10" height="10" fill="#FFB900"/>
            </svg>
        `
        : `
            <img
                src="https://cdn.simpleicons.org/${tech.slug}"
                alt="${tech.name}"
                loading="lazy"
            />
        `;

    return `
        <div class="tech-logo" title="${tech.name}">
            ${logo}
            <span>${tech.name}</span>
        </div>
    `;
}


logoTracks.forEach((track, index) => {
    const logos = index === 0
        ? techLogos
        : [...techLogos].reverse();

    const logoMarkup = logos.map(createTechLogo).join('');

    // Duplicate the sequence for seamless scrolling
    track.innerHTML = logoMarkup + logoMarkup;
});

const skillsGrid = document.getElementById('skillsGrid');


skillCats.forEach((cat, i) => {

    const el = document.createElement('div');

    el.className =
        'skill-cat reveal' +
        (
            i % 3 === 1
                ? ' reveal-delay-1'
                : i % 3 === 2
                    ? ' reveal-delay-2'
                    : ''
        );

    el.innerHTML = `
        <h4>${cat.title}</h4>

        <div class="skill-list">

            ${cat.items.map(([label, ic]) => `
                <div class="skill-item">

                    <span class="ic">
                        ${icon(ic)}
                    </span>

                    <span>${label}</span>

                </div>
            `).join('')}

        </div>
    `;

    skillsGrid.appendChild(el);

    io.observe(el);

});

/* =========================================
EXPERIENCE — SCROLL REVEAL
========================================= */

(() => {
    const roadmapItems = document.querySelectorAll(
        ".experience-roadmap .roadmap-item"
    );

    if (!roadmapItems.length) return;

    // Show everything if IntersectionObserver is unavailable
    if (!("IntersectionObserver" in window)) {
        roadmapItems.forEach(item => {
            item.classList.add("is-visible");
        });
        return;
    }

    const roadmapObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        }
    );

    roadmapItems.forEach(item => {
        roadmapObserver.observe(item);
    });
})();
