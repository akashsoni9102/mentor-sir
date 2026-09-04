import React, { useState, useEffect } from "react";
import { Menu, X, User, ChevronDown, ChevronRight, Search } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthModal from "../features/auth/components/AuthModal";
import { getDashboardPath, getUserDisplayName } from "../features/auth/auth.utils";
// import ms_logo from "../assets/logo/ms_new_logo.png";
import mentorsir_logo from "../assets/logo/mentorsir_logo.png";

// Helper: split array into chunks
const chunkArray = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

// ---------- Flatten all navigation items for search ----------
const flattenNavItems = (items) => {
  let flat = [];
  const traverse = (node) => {
    if (node.path && node.text) {
      flat.push({ text: node.text, path: node.path });
    }
    if (node.children) {
      node.children.forEach(traverse);
    }
    if (node.dropdown) {
      node.dropdown.forEach(traverse);
    }
  };
  items.forEach(traverse);
  return flat;
};

// ---------- Dropdown Data (fully restored) ----------
// UPSC DROPDOWN
const UPSC_CATEGORIES = [
  {
    text: "Coachings",
    path: "/upsc/coachings",
    children: [
      { text: "ALS IAS Academy", path: "/upsc/als-ias" },
      { text: "Analog IAS Academy", path: "/upsc/analog-ias-academy" },
      { text: "APTI PLUS Academy ", path: "/upsc/apti-plus" },
      { text: "Chanakya IAS Academy", path: "/upsc/chanakya-ias-academy" },
      { text: "ClearIAS", path: "/upsc/clearias" },
      { text: "Civilsdaily", path: "/upsc/civilsdaily" },
      { text: "Dhyeya IAS", path: "/upsc/dhyeya-ias" },
      { text: "Drishti IAS", path: "/upsc/drishti-ias" },
      { text: "Ekalavya IAS Academy", path: "/upsc/ekalavya-ias" },
      { text: "Elite IAS Academy", path: "/upsc/elite-ias" },
      { text: "ForumIAS", path: "/upsc/forumias" },
      { text: "GS Score", path: "/upsc/gs-score" },
      { text: "Insights IAS", path: "/upsc/insights-ias" },
      { text: "IAS Parliament", path: "/upsc/ias-parliament" },
      { text: "IASbaba", path: "/upsc/iasbaba" },
      { text: "IASHub", path: "/upsc/iashub" },
      { text: "Khan Study Group (KSG)", path: "/upsc/ksg" },
      { text: "La Excellence IAS Academy", path: "/upsc/la-excellence" },
      { text: "Legacy IAS Academy", path: "/upsc/legacy-ias" },
      { text: "Lukman IAS", path: "/upsc/lukman-ias" },
      { text: "Made Easy IAS", path: "/upsc/made-easy-ias" },
      { text: "NEXT IAS", path: "/upsc/next-ias" },
      { text: "Nirman IAS", path: "/upsc/nirman-ias" },
      { text: "Nirnay IAS", path: "/upsc/nirnay-ias" },
      { text: "O2 IAS Academy", path: "/upsc/o2-ias-academy" },
      { text: "Plutus IAS", path: "/upsc/plutus-ias" },
      { text: "Pragnya IAS Academy", path: "/upsc/pragnya-ias" },
      { text: "PW Only IAS", path: "/upsc/pw-only-ias" },
      { text: "Rau's IAS Study Circle", path: "/upsc/raus-ias" },
      { text: "Saarthi IAS", path: "/upsc/saarthi-ias" },
      { text: "Samkalp IAS Forum", path: "/upsc/samkalp-ias" },
      { text: "Shankar IAS Academy", path: "/upsc/shankar-ias" },
      { text: "Sriram's IAS", path: "/upsc/srirams-ias" },
      { text: "Subhra Ranjan IAS", path: "/upsc/subhra-ranjan" },
      { text: "Tathastu ICS", path: "/upsc/tathastu-ics" },
      { text: "The Prayas India", path: "/upsc/the-prayas-india" },
      { text: "Unacademy UPSC", path: "/upsc/unacademy-upsc" },
      { text: "Vajirao & Reddy Institute", path: "/upsc/vajirao-reddy" },
      { text: "Vajiram & Ravi", path: "/upsc/vajiram-ravi" },
      { text: "Vision IAS", path: "/upsc/vision-ias" },
      { text: "Vidyapeeth IAS", path: "/upsc/vidyapeeth-ias" },
      { text: "Yojna IAS", path: "/upsc/yojna-ias" }
    ]
  },
  {
    text: "Subjects",
    path: "/upsc/subjects",
    children: [
      { text: "GS1", path: "/upsc/subjects/gs1" },
      { text: "GS2", path: "/upsc/subjects/gs2" },
      { text: "GS3", path: "/upsc/subjects/gs3" },
      { text: "GS4", path: "/upsc/subjects/gs4" },
      {
        text: "Current Affairs",
        path: "/upsc/subjects/current-affairs",
        children: [{ text: "Dipin Sir", path: "/upsc/subjects/current-affairs/dipin-sir" }]
      },
      {
        text: "Optional",
        children: [
          {
            text: "PSIR",
            children: [
              { text: "Subhra Ranjan IAS", path: "/upsc/subhra-ranjan-ias" },
              { text: "Plutus IAS", path: "/upsc/plutus-ias" },
              { text: "Sarswati IAS", path: "/upsc/sarswati-ias" },
              { text: "Tathastu IAS", path: "/upsc/tathastu-ias" }
            ]
          },
          {
            text: "Sociology",
            children: [
              { text: "Praveen Kishore - NICE IAS", path: "/upsc/nice-ias" },
              { text: "Vikash Ranjan - TRIUMPH IAS", path: "/upsc/triumph-ias" },
              { text: "Sarrthi IAS Pranay Aggarwal", path: "/upsc/sarrthi-ias" }
            ]
          },
          { text: "Anthropology", path: "/upsc/subjects/anthropology" },
          { text: "Public Administration", path: "/upsc/subjects/public-administration" },
          { text: "Philosophy", path: "/upsc/subjects/philosophy" },
          { text: "Mathematics", path: "/upsc/subjects/mathematics" }
        ]
      },
      { text: "Essay", path: "/upsc/subjects/essay" },
      { text: "CSAT", path: "/upsc/subjects/csat" }
    ]
  },
  {
    text: "Mentorship Institutes",
    path: "/upsc/mentorship-institutes",
    children: [
      { text: "Chanakya IAS Academy", path: "/upsc/mentorship-institutes/chanakya-ias" },
    ]
  }
];

// IIT JEE DROPDOWN
const IITJEE_CATEGORIES = [
  {
    text: "Top Coaching Institutes",
    path: "/iitjee/top-coaching-institutes",
    children: [
      { text: "Aakash Institute", path: "/iitjee/aakash-institute" },
      { text: "Aakash BYJU'S", path: "/iitjee/aakash-byjus" },
      { text: "ABC Classes", path: "/iitjee/abc-classes" },
      { text: "Ables Education", path: "/iitjee/ables-education" },
      { text: "AIMS Education", path: "/iitjee/aims-education" },
      { text: "Allen Career Institute", path: "/iitjee/allen" },
      { text: "Anugraham Classes", path: "/iitjee/anugraham-classes" },
      { text: "Arka Institutions", path: "/iitjee/arka-institutions" },
      { text: "Bakliwal Tutorials", path: "/iitjee/bakliwal-tutorials" },
      { text: "Bansal Classes", path: "/iitjee/bansal-classes" },
      { text: "BASE Educational Services", path: "/iitjee/base-educational-services" },
      { text: "Brilliant Tutorials", path: "/iitjee/brilliant-tutorials" },
      { text: "Byju's JEE", path: "/iitjee/byjus-jee" },
      { text: "Cambridge Classes", path: "/iitjee/cambridge-classes" },
      { text: "Career Avenues", path: "/iitjee/career-avenues" },
      { text: "Career Point", path: "/iitjee/career-point" },
      { text: "CatalyseR", path: "/iitjee/catalyser" },
      { text: "Dakshana Foundation", path: "/iitjee/dakshana-foundation" },
      { text: "Doubtnut", path: "/iitjee/doubtnut" },
      { text: "Engineers Study Circle", path: "/iitjee/engineers-study-circle" },
      { text: "FIITJEE", path: "/iitjee/fiitjee" },
      { text: "GATEIIT", path: "/iitjee/gateiit" },
      { text: "GIITJEE", path: "/iitjee/giitjee" },
      { text: "Gyanaj", path: "/iitjee/gyanaj" },
      { text: "Gupta Tutorials", path: "/iitjee/gupta-tutorials" },
      { text: "IIT Study Circle", path: "/iitjee/iit-study-circle" },
      { text: "IITians Pace Education", path: "/iitjee/iitians-pace" },
      { text: "IITians Spectrum Edutech", path: "/iitjee/iitians-spectrum-edutech" },
      { text: "Imbibe", path: "/iitjee/imbibe" },
      { text: "Insight Kota", path: "/iitjee/insight-kota" },
      { text: "Kalrashukla Classes", path: "/iitjee/kalrashukla-classes" },
      { text: "KLiit JEE Academy", path: "/iitjee/kliit-jee-academy" },
      { text: "Matrix JEE Academy", path: "/iitjee/matrix-jee-academy" },
      { text: "M. Prakash Institute", path: "/iitjee/m-prakash-institute" },
      { text: "Motion Education", path: "/iitjee/motion-education" },
      { text: "Narayana Coaching Centres", path: "/iitjee/narayana" },
      { text: "Nucleus Education", path: "/iitjee/nucleus-education" },
      { text: "PACE IIT & Medical", path: "/iitjee/pace-iit-medical" },
      { text: "Physics Wallah", path: "/iitjee/physics-wallah" },
      { text: "PIE Education", path: "/iitjee/pie-education" },
      { text: "Prime Academy", path: "/iitjee/prime-academy" },
      { text: "Rao IIT Academy", path: "/iitjee/rao-iit-academy" },
      { text: "Reliable Institute", path: "/iitjee/reliable-institute" },
      { text: "Resonance Eduventures", path: "/iitjee/resonance" },
      { text: "S. Chandrasekhar Academy", path: "/iitjee/s-chandrasekhar-academy" },
      { text: "Sahil Study Circle", path: "/iitjee/sahil-study-circle" },
      { text: "Shankar IAS JEE Programs", path: "/iitjee/shankar-ias-jee" },
      { text: "Sri Chaitanya", path: "/iitjee/sri-chaitanya" },
      { text: "Super 30", path: "/iitjee/super-30" },
      { text: "Takshila Institute", path: "/iitjee/takshila-institute" },
      { text: "TalentSprint", path: "/iitjee/talentsprint" },
      { text: "Talent-Sindia", path: "/iitjee/talent-sindia" },
      { text: "The Scholars Hub", path: "/iitjee/the-scholars-hub" },
      { text: "Toppers Academy", path: "/iitjee/toppers-academy" },
      { text: "Toppr", path: "/iitjee/toppr" },
      { text: "Unacademy JEE", path: "/iitjee/unacademy-jee" },
      { text: "Vedantu JEE", path: "/iitjee/vedantu-jee" },
      { text: "Vibrant Academy", path: "/iitjee/vibrant-academy" },
      { text: "Vidyamandir Classes", path: "/iitjee/vmc" },
      { text: "Vision Infinity", path: "/iitjee/vision-infinity" }
    ]
  }
];

// NEET DROPDOWN
const NEET_CATEGORIES = [
  {
    text: "Top Coaching Institutes",
    path: "/neet/top-coaching-institutes",
    children: [
      { text: "Aakash Institute", path: "/neet/aakash-institute" },
      { text: "Aakash BYJU'S", path: "/neet/aakash-byjus" },
      { text: "Allen Career Institute", path: "/neet/allen" },
      { text: "Anand Institute of Mathematics", path: "/neet/anand-institute-of-mathematics" },
      { text: "Aptitude Classes", path: "/neet/aptitude-classes" },
      { text: "Arjuna NEET Academy", path: "/neet/arjuna-neet-academy" },
      { text: "Bansal Classes", path: "/neet/bansal-classes" },
      { text: "Biology by Dr. Ali", path: "/neet/biology-by-dr-ali" },
      { text: "Brilliant Tutorials", path: "/neet/brilliant-tutorials" },
      { text: "Career Point", path: "/neet/career-point" },
      { text: "CatalyseR", path: "/neet/catalyser" },
      { text: "Chem Academy", path: "/neet/chem-academy" },
      { text: "Darwin Education", path: "/neet/darwin-education" },
      { text: "Dronacharya NEET Academy", path: "/neet/dronacharya-neet-academy" },
      { text: "Etoos India", path: "/neet/etoos-india" },
      { text: "FIITJEE Medical", path: "/neet/fiitjee-medical" },
      { text: "Gurukripa Career Institute", path: "/neet/gurukripa-career-institute" },
      { text: "IIB Career Institute", path: "/neet/iib-career-institute" },
      { text: "Institute of Biology", path: "/neet/institute-of-biology" },
      { text: "JRS Tutorials", path: "/neet/jrs-tutorials" },
      { text: "Motion Education", path: "/neet/motion-education" },
      { text: "M. Prakash Institute", path: "/neet/m-prakash-institute" },
      { text: "Narayana Coaching Centre", path: "/neet/narayana" },
      { text: "Narayana eTechno School", path: "/neet/narayana-etechno" },
      { text: "Nucleus Education", path: "/neet/nucleus-education" },
      { text: "PACE IIT & Medical", path: "/neet/pace-iit-medical" },
      { text: "Physics Wallah", path: "/neet/physics-wallah" },
      { text: "Prachand NEET Academy", path: "/neet/prachand-neet-academy" },
      { text: "Rao IIT Academy Medical", path: "/neet/rao-iit-academy-medical" },
      { text: "Reliable Institute", path: "/neet/reliable-institute" },
      { text: "Resonance Eduventures", path: "/neet/resonance" },
      { text: "Saksham Academy", path: "/neet/saksham-academy" },
      { text: "Sri Chaitanya", path: "/neet/sri-chaitanya" },
      { text: "Super 30", path: "/neet/super-30" },
      { text: "Takshila Institute", path: "/neet/takshila-institute" },
      { text: "Target PMT", path: "/neet/target-pmt" },
      { text: "Toppr NEET", path: "/neet/toppr-neet" },
      { text: "Unacademy NEET", path: "/neet/unacademy-neet" },
      { text: "Vaidik Academy", path: "/neet/vaidik-academy" },
      { text: "Vedantu NEET", path: "/neet/vedantu-neet" },
      { text: "Vibrant Academy", path: "/neet/vibrant-academy" },
      { text: "Vidyamandir Classes (VMC)", path: "/neet/vmc" },
      { text: "Vision NEET Academy", path: "/neet/vision-neet-academy" }
    ]
  }
];

const navItems = [
  { path: "/mentors", text: "Your Mentor" },
  {
    path: "/testimonials",
    text: "Write Reviews",
    dropdown: [
      { text: "UPSC", path: "/upsc", children: UPSC_CATEGORIES },
      { text: "IIT JEE", path: "/iitjee", children: IITJEE_CATEGORIES },
      { text: "NEET", path: "/neet", children: NEET_CATEGORIES },
    ],
  },
  { path: "/mains-programs", text: "Our Programs" },
  { path: "/testimonials", text: "Our Testimonials" },
  { path: "/contactus", text: "Contact Us" },
];

// Flatten for search
const allNavItems = flattenNavItems(navItems);

const getUserInitials = (user) => {
  const name = getUserDisplayName(user);
  if (!name || name === "User") return null;

  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return initials || null;
};

// ---------- Multi‑column dropdown components (unchanged) ----------
const DesktopDropdownItem = ({ item, mainColor, hoverColor }) => {
  const [isHovered, setIsHovered] = useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const ITEMS_PER_COLUMN = 15;

  if (!hasChildren) {
    return (
      <Link
        to={item.path}
        className="block px-4 py-2 text-sm whitespace-nowrap hover:bg-purple-50 transition-colors"
        style={{ color: mainColor }}
      >
        {item.text}
      </Link>
    );
  }

  const needsMultiColumn = item.children.length > ITEMS_PER_COLUMN;
  const columns = needsMultiColumn ? chunkArray(item.children, ITEMS_PER_COLUMN) : [item.children];
  const columnCount = columns.length;

  return (
    <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div
        className="flex justify-between items-center px-4 py-2 text-sm hover:bg-purple-50 cursor-pointer"
        style={{ color: mainColor }}
      >
        <span>{item.text}</span>
        <ChevronRight size={14} className="ml-2" />
      </div>
      <div
        aria-hidden={!isHovered}
        className={`absolute left-full top-0 ml-1 z-30 bg-white shadow-lg border border-purple-100 transition-all duration-200 ease-out ${
          needsMultiColumn ? "w-auto" : "w-56"
        } ${isHovered ? "visible translate-x-0 scale-100 opacity-100" : "invisible -translate-x-1 scale-[0.98] opacity-0 pointer-events-none"}`}
      >
          <div
            className={`grid ${needsMultiColumn ? `grid-cols-${columnCount}` : ""} gap-1 p-1`}
            style={needsMultiColumn ? { gridTemplateColumns: `repeat(${columnCount}, minmax(200px, auto))` } : {}}
          >
            {columns.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col">
                {column.map((child, idx) => (
                  <DesktopDropdownItem key={idx} item={child} mainColor={mainColor} hoverColor={hoverColor} />
                ))}
              </div>
            ))}
          </div>
        </div>
    </div>
  );
};

const DesktopDropdown = ({ trigger, items, mainColor, hoverColor }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ITEMS_PER_COLUMN = 15;
  const needsMultiColumn = items.length > ITEMS_PER_COLUMN;
  const columns = needsMultiColumn ? chunkArray(items, ITEMS_PER_COLUMN) : [items];
  const columnCount = columns.length;

  return (
    <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="flex items-center gap-1 rounded-md px-3 py-2 font-semibold whitespace-nowrap text-purple-700 transition-colors duration-200 hover:bg-purple-50 hover:text-purple-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
      >
        {trigger.text}
        <ChevronDown size={16} className={`transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <div
        aria-hidden={!isOpen}
        className={`absolute left-0 mt-1 z-20 bg-white shadow-lg border border-purple-100 transition-all duration-200 ease-out ${
          needsMultiColumn ? "w-auto" : "w-56"
        } ${isOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0 pointer-events-none"}`}
      >
          <div
            className={`grid ${needsMultiColumn ? `grid-cols-${columnCount}` : ""} gap-1 p-1`}
            style={needsMultiColumn ? { gridTemplateColumns: `repeat(${columnCount}, minmax(200px, auto))` } : {}}
          >
            {columns.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col">
                {column.map((item, idx) =>
                  item.children ? (
                    <DesktopDropdownItem key={idx} item={item} mainColor={mainColor} hoverColor={hoverColor} />
                  ) : (
                    <Link
                      key={idx}
                      to={item.path}
                      className="block px-4 py-2 text-sm hover:bg-purple-50 transition-colors whitespace-nowrap"
                      style={{ color: mainColor }}
                    >
                      {item.text}
                    </Link>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
    </div>
  );
};

// ---------- Mobile components (unchanged) ----------
const MobileAccordion = ({ item, mainColor, level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasDropdown = item.dropdown && item.dropdown.length > 0;
  if (!hasDropdown) {
    return (
      <Link to={item.path} style={{ color: mainColor }} className="block p-3 rounded-md hover:bg-purple-50 font-semibold">
        {item.text}
      </Link>
    );
  }
  return (
    <div>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex justify-between items-center w-full p-3 rounded-md hover:bg-purple-50 font-semibold"
        style={{ color: mainColor }}
      >
        <span>{item.text}</span>
        <ChevronDown size={18} className={`transition-transform duration-300 ease-out ${isExpanded ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="ml-4 space-y-1 border-l-2 border-purple-200 pl-2 pt-1">
            {item.dropdown.map((subItem, idx) => (
              <MobileRecursiveItem key={idx} item={subItem} mainColor={mainColor} level={level + 1} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MobileRecursiveItem = ({ item, mainColor, level }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;
  if (!hasChildren) {
    return (
      <Link to={item.path} className="block p-2 rounded-md hover:bg-purple-50" style={{ color: mainColor }}>
        {item.text}
      </Link>
    );
  }
  return (
    <div>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex justify-between items-center w-full p-2 rounded-md hover:bg-purple-50"
        style={{ color: mainColor }}
      >
        <span>{item.text}</span>
        <ChevronDown size={14} className={`transition-transform duration-300 ease-out ${isExpanded ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="ml-4 space-y-1 border-l border-purple-200 pl-2 pt-1">
            {item.children.map((child, idx) => (
              <MobileRecursiveItem key={idx} item={child} mainColor={mainColor} level={level + 1} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- Search Modal ----------
const SearchModal = ({ isOpen, onClose, items, mainColor }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const filtered = items.filter(item =>
      item.text.toLowerCase().includes(lowerQuery)
    );
    setResults(filtered.slice(0, 10));
  }, [query, items]);

  const handleSelect = (path) => {
    navigate(path);
    onClose();
    setQuery("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold" style={{ color: mainColor }}>Search</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        <div className="p-4">
          <input
            type="text"
            placeholder="Type to search coachings, mentors, subjects, reviews..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <div className="mt-4 max-h-96 overflow-y-auto">
            {results.length === 0 && query && (
              <p className="text-gray-500 text-center py-4">No results found</p>
            )}
            {results.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(item.path)}
                className="w-full text-left px-3 py-2 hover:bg-purple-50 rounded-md transition-colors"
              >
                <span className="font-medium" style={{ color: mainColor }}>{item.text}</span>
                <span className="text-xs text-gray-400 block truncate">{item.path}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- Main Navbar ----------
const Navbar = ({ currentUser, setCurrentUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authOptions, setAuthOptions] = useState({});
  const [showSearch, setShowSearch] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  const mainColor = "#9929EA";
  const hoverColor = "#B454FF";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < lastScrollY || currentScrollY < 10) setIsVisible(true);
      else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsOpen(false);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleOpenLoginModal = () => setShowAuth(true);
    const handleOpenMentorRegisterModal = (event) => {
      setAuthOptions({
        initialRole: event.detail?.role || "mentor",
        initialIsLogin: event.detail?.mode !== "register",
      });
      setShowAuth(true);
    };
    window.addEventListener("openLoginModal", handleOpenLoginModal);
    window.addEventListener("openMentorRegisterModal", handleOpenMentorRegisterModal);
    return () => {
      window.removeEventListener("openLoginModal", handleOpenLoginModal);
      window.removeEventListener("openMentorRegisterModal", handleOpenMentorRegisterModal);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/" && new URLSearchParams(location.search).get("auth") === "login") {
      setShowAuth(true);
      navigate("/", { replace: true });
    }
  }, [location.pathname, location.search, navigate]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className={`bg-white/95 backdrop-blur-md px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-2 sm:py-3 md:py-4 shadow-lg border-b border-purple-100 fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out transform ${
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        } hover:shadow-xl hover:bg-white`}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0 h-10 overflow-hidden gap-2">
            {/* <img
              src={ms_logo}
              alt="Mentorsir Logo"
              className="object-contain transition-transform duration-300 hover:scale-105"
              style={{ height: "45px", width: "auto", transform: "translateY(2px)" }}
            /> */}
            <img
              src={mentorsir_logo}
              alt="Mentorsir Logo"
              className="object-contain transition-transform duration-300 hover:scale-105"
              style={{ height: "30px", width: "auto", transform: "translateY(2px)" }}
            />
          </Link>

          {/* Desktop Menu - reduced gap */}
          <ul className="hidden lg:flex flex-1 min-w-0 justify-center gap-1 xl:gap-2 text-sm xl:text-base">
            {navItems.map((item, idx) => {
              if (item.dropdown) {
                return (
                  <li key={idx}>
                    <DesktopDropdown trigger={item} items={item.dropdown} mainColor={mainColor} hoverColor={hoverColor} />
                  </li>
                );
              }
              const isActive = location.pathname === item.path;
              return (
                <li key={idx}>
                  <Link
                    to={item.path}
                    className={`inline-block min-w-fit rounded-md px-3 py-2 font-semibold whitespace-nowrap text-purple-700 transition-colors duration-200 hover:bg-purple-50 hover:text-purple-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 ${
                      isActive ? "font-bold" : "font-semibold"
                    }`}
                  >
                    {item.text}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Right Icons: Search + User/Login */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Search Icon */}
            <button
              type="button"
              onClick={() => setShowSearch(true)}
              aria-label="Search"
              title="Search"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
                borderColor: `${mainColor}30`,
              }}
            >
              <Search className="w-5 h-5" style={{ color: mainColor }} />
            </button>

            {/* User / Login */}
            {currentUser ? (
              <button
                type="button"
                onClick={() => navigate(getDashboardPath(currentUser))}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
                  borderColor: `${mainColor}30`,
                }}
                title="Open dashboard"
                aria-label="Open dashboard"
              >
                {getUserInitials(currentUser) ? (
                  <span className="text-sm font-extrabold tracking-wide" style={{ color: mainColor }}>
                    {getUserInitials(currentUser)}
                  </span>
                ) : (
                  <User className="w-5 h-5" style={{ color: mainColor }} />
                )}
              </button>
            ) : (
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
                  borderColor: `${mainColor}30`,
                }}
                onClick={() => setShowAuth(true)}
              >
                <User className="w-5 h-5" style={{ color: mainColor }} />
              </div>
            )}
          </div>

          {/* Mobile Right Section */}
          <div className="lg:hidden flex items-center gap-2">
            <button onClick={() => setShowSearch(true)} className="p-2 rounded-full hover:bg-purple-50 transition-colors">
              <Search size={20} color={mainColor} />
            </button>
            {currentUser ? (
              <button
                type="button"
                onClick={() => {
                  navigate(getDashboardPath(currentUser));
                  setIsOpen(false);
                }}
                className="w-9 h-9 rounded-full flex items-center justify-center border-2 border-purple-700 text-purple-700 transition-colors duration-300 hover:bg-purple-50"
                title="Open dashboard"
                aria-label="Open dashboard"
              >
                {getUserInitials(currentUser) ? (
                  <span className="text-xs font-extrabold tracking-wide">{getUserInitials(currentUser)}</span>
                ) : (
                  <User size={19} />
                )}
              </button>
            ) : (
              <button
                onClick={() => setShowAuth(true)}
                className="h-9 px-4 rounded-full font-semibold text-sm bg-purple-700 text-white transition-colors duration-300 hover:bg-purple-600"
              >
                Login
              </button>
            )}
            <button
              type="button"
              className="p-2 hover:bg-purple-50 rounded-md transition-colors duration-200"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} color={mainColor} /> : <Menu size={24} color={mainColor} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <>
            <button type="button" aria-label="Close navigation menu" onClick={() => setIsOpen(false)} className="lg:hidden fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-[2px]" />
            <div className="lg:hidden absolute top-full left-0 right-0 z-50 border-t border-purple-100 bg-white p-4 shadow-2xl text-base max-h-[calc(100vh-7rem)] overflow-y-auto">
            {navItems.map((item, idx) => {
              if (item.dropdown) return <MobileAccordion key={idx} item={item} mainColor={mainColor} />;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={idx}
                  to={item.path}
                  style={{ color: mainColor }}
                  className={`block p-3 rounded-md hover:bg-purple-50 border-b border-gray-100 last:border-0 ${
                    isActive ? "font-bold" : "font-semibold"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.text}
                </Link>
              );
            })}
            </div>
          </>
        )}
      </nav>

      <SearchModal isOpen={showSearch} onClose={() => setShowSearch(false)} items={allNavItems} mainColor={mainColor} />
      {showAuth && (
        <AuthModal
          {...authOptions}
          onClose={() => setShowAuth(false)}
          setCurrentUser={setCurrentUser}
        />
      )}
    </>
  );
};

export default Navbar;


// import React, { useState, useEffect } from "react";
// import { Menu, X, User, ChevronDown, ChevronRight, Search } from "lucide-react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import AuthModal from "../features/auth/components/AuthModal";
// import { getDashboardPath, getUserDisplayName } from "../features/auth/auth.utils";
// // import ms_logo from "../assets/logo/ms_new_logo.png";
// import mentorsir_logo from "../assets/logo/mentorsir_logo.png";

// // Helper: split array into chunks
// const chunkArray = (arr, size) => {
//   const chunks = [];
//   for (let i = 0; i < arr.length; i += size) {
//     chunks.push(arr.slice(i, i + size));
//   }
//   return chunks;
// };

// // ---------- Flatten all navigation items for search ----------
// const flattenNavItems = (items) => {
//   let flat = [];
//   const traverse = (node) => {
//     if (node.path && node.text) {
//       flat.push({ text: node.text, path: node.path });
//     }
//     if (node.children) {
//       node.children.forEach(traverse);
//     }
//     if (node.dropdown) {
//       node.dropdown.forEach(traverse);
//     }
//   };
//   items.forEach(traverse);
//   return flat;
// };

// // ---------- Dropdown Data (fully restored) ----------
// // UPSC DROPDOWN
// const UPSC_CATEGORIES = [
//   {
//     text: "Coachings",
//     path: "/upsc/coachings",
//     children: [
//       { text: "ALS IAS Academy", path: "/upsc/als-ias" },
//       { text: "Analog IAS Academy", path: "/upsc/analog-ias-academy" },
//       { text: "APTI PLUS Academy ", path: "/upsc/apti-plus" },
//       { text: "Chanakya IAS Academy", path: "/upsc/chanakya-ias-academy" },
//       { text: "ClearIAS", path: "/upsc/clearias" },
//       { text: "Civilsdaily", path: "/upsc/civilsdaily" },
//       { text: "Dhyeya IAS", path: "/upsc/dhyeya-ias" },
//       { text: "Drishti IAS", path: "/upsc/drishti-ias" },
//       { text: "Ekalavya IAS Academy", path: "/upsc/ekalavya-ias" },
//       { text: "Elite IAS Academy", path: "/upsc/elite-ias" },
//       { text: "ForumIAS", path: "/upsc/forumias" },
//       { text: "GS Score", path: "/upsc/gs-score" },
//       { text: "Insights IAS", path: "/upsc/insights-ias" },
//       { text: "IAS Parliament", path: "/upsc/ias-parliament" },
//       { text: "IASbaba", path: "/upsc/iasbaba" },
//       { text: "IASHub", path: "/upsc/iashub" },
//       { text: "Khan Study Group (KSG)", path: "/upsc/ksg" },
//       { text: "La Excellence IAS Academy", path: "/upsc/la-excellence" },
//       { text: "Legacy IAS Academy", path: "/upsc/legacy-ias" },
//       { text: "Lukman IAS", path: "/upsc/lukman-ias" },
//       { text: "Made Easy IAS", path: "/upsc/made-easy-ias" },
//       { text: "NEXT IAS", path: "/upsc/next-ias" },
//       { text: "Nirman IAS", path: "/upsc/nirman-ias" },
//       { text: "Nirnay IAS", path: "/upsc/nirnay-ias" },
//       { text: "O2 IAS Academy", path: "/upsc/o2-ias-academy" },
//       { text: "Plutus IAS", path: "/upsc/plutus-ias" },
//       { text: "Pragnya IAS Academy", path: "/upsc/pragnya-ias" },
//       { text: "PW Only IAS", path: "/upsc/pw-only-ias" },
//       { text: "Rau's IAS Study Circle", path: "/upsc/raus-ias" },
//       { text: "Saarthi IAS", path: "/upsc/saarthi-ias" },
//       { text: "Samkalp IAS Forum", path: "/upsc/samkalp-ias" },
//       { text: "Shankar IAS Academy", path: "/upsc/shankar-ias" },
//       { text: "Sriram's IAS", path: "/upsc/srirams-ias" },
//       { text: "Subhra Ranjan IAS", path: "/upsc/subhra-ranjan" },
//       { text: "Tathastu ICS", path: "/upsc/tathastu-ics" },
//       { text: "The Prayas India", path: "/upsc/the-prayas-india" },
//       { text: "Unacademy UPSC", path: "/upsc/unacademy-upsc" },
//       { text: "Vajirao & Reddy Institute", path: "/upsc/vajirao-reddy" },
//       { text: "Vajiram & Ravi", path: "/upsc/vajiram-ravi" },
//       { text: "Vision IAS", path: "/upsc/vision-ias" },
//       { text: "Vidyapeeth IAS", path: "/upsc/vidyapeeth-ias" },
//       { text: "Yojna IAS", path: "/upsc/yojna-ias" }
//     ]
//   },
//   {
//     text: "Subjects",
//     path: "/upsc/subjects",
//     children: [
//       { text: "GS1", path: "/upsc/subjects/gs1" },
//       { text: "GS2", path: "/upsc/subjects/gs2" },
//       { text: "GS3", path: "/upsc/subjects/gs3" },
//       { text: "GS4", path: "/upsc/subjects/gs4" },
//       {
//         text: "Current Affairs",
//         path: "/upsc/subjects/current-affairs",
//         children: [{ text: "Dipin Sir", path: "/upsc/subjects/current-affairs/dipin-sir" }]
//       },
//       {
//         text: "Optional",
//         children: [
//           {
//             text: "PSIR",
//             children: [
//               { text: "Subhra Ranjan IAS", path: "/upsc/subhra-ranjan-ias" },
//               { text: "Plutus IAS", path: "/upsc/plutus-ias" },
//               { text: "Sarswati IAS", path: "/upsc/sarswati-ias" },
//               { text: "Tathastu IAS", path: "/upsc/tathastu-ias" }
//             ]
//           },
//           {
//             text: "Sociology",
//             children: [
//               { text: "Praveen Kishore - NICE IAS", path: "/upsc/nice-ias" },
//               { text: "Vikash Ranjan - TRIUMPH IAS", path: "/upsc/triumph-ias" },
//               { text: "Sarrthi IAS Pranay Aggarwal", path: "/upsc/sarrthi-ias" }
//             ]
//           },
//           { text: "Anthropology", path: "/upsc/subjects/anthropology" },
//           { text: "Public Administration", path: "/upsc/subjects/public-administration" },
//           { text: "Philosophy", path: "/upsc/subjects/philosophy" },
//           { text: "Mathematics", path: "/upsc/subjects/mathematics" }
//         ]
//       },
//       { text: "Essay", path: "/upsc/subjects/essay" },
//       { text: "CSAT", path: "/upsc/subjects/csat" }
//     ]
//   },
//   {
//     text: "Mentorship Institutes",
//     path: "/upsc/mentorship-institutes",
//     children: [
//       { text: "Chanakya IAS Academy", path: "/upsc/mentorship-institutes/chanakya-ias" },
//     ]
//   }
// ];

// // IIT JEE DROPDOWN
// const IITJEE_CATEGORIES = [
//   {
//     text: "Top Coaching Institutes",
//     path: "/iitjee/top-coaching-institutes",
//     children: [
//       { text: "Aakash Institute", path: "/iitjee/aakash-institute" },
//       { text: "Aakash BYJU'S", path: "/iitjee/aakash-byjus" },
//       { text: "ABC Classes", path: "/iitjee/abc-classes" },
//       { text: "Ables Education", path: "/iitjee/ables-education" },
//       { text: "AIMS Education", path: "/iitjee/aims-education" },
//       { text: "Allen Career Institute", path: "/iitjee/allen" },
//       { text: "Anugraham Classes", path: "/iitjee/anugraham-classes" },
//       { text: "Arka Institutions", path: "/iitjee/arka-institutions" },
//       { text: "Bakliwal Tutorials", path: "/iitjee/bakliwal-tutorials" },
//       { text: "Bansal Classes", path: "/iitjee/bansal-classes" },
//       { text: "BASE Educational Services", path: "/iitjee/base-educational-services" },
//       { text: "Brilliant Tutorials", path: "/iitjee/brilliant-tutorials" },
//       { text: "Byju's JEE", path: "/iitjee/byjus-jee" },
//       { text: "Cambridge Classes", path: "/iitjee/cambridge-classes" },
//       { text: "Career Avenues", path: "/iitjee/career-avenues" },
//       { text: "Career Point", path: "/iitjee/career-point" },
//       { text: "CatalyseR", path: "/iitjee/catalyser" },
//       { text: "Dakshana Foundation", path: "/iitjee/dakshana-foundation" },
//       { text: "Doubtnut", path: "/iitjee/doubtnut" },
//       { text: "Engineers Study Circle", path: "/iitjee/engineers-study-circle" },
//       { text: "FIITJEE", path: "/iitjee/fiitjee" },
//       { text: "GATEIIT", path: "/iitjee/gateiit" },
//       { text: "GIITJEE", path: "/iitjee/giitjee" },
//       { text: "Gyanaj", path: "/iitjee/gyanaj" },
//       { text: "Gupta Tutorials", path: "/iitjee/gupta-tutorials" },
//       { text: "IIT Study Circle", path: "/iitjee/iit-study-circle" },
//       { text: "IITians Pace Education", path: "/iitjee/iitians-pace" },
//       { text: "IITians Spectrum Edutech", path: "/iitjee/iitians-spectrum-edutech" },
//       { text: "Imbibe", path: "/iitjee/imbibe" },
//       { text: "Insight Kota", path: "/iitjee/insight-kota" },
//       { text: "Kalrashukla Classes", path: "/iitjee/kalrashukla-classes" },
//       { text: "KLiit JEE Academy", path: "/iitjee/kliit-jee-academy" },
//       { text: "Matrix JEE Academy", path: "/iitjee/matrix-jee-academy" },
//       { text: "M. Prakash Institute", path: "/iitjee/m-prakash-institute" },
//       { text: "Motion Education", path: "/iitjee/motion-education" },
//       { text: "Narayana Coaching Centres", path: "/iitjee/narayana" },
//       { text: "Nucleus Education", path: "/iitjee/nucleus-education" },
//       { text: "PACE IIT & Medical", path: "/iitjee/pace-iit-medical" },
//       { text: "Physics Wallah", path: "/iitjee/physics-wallah" },
//       { text: "PIE Education", path: "/iitjee/pie-education" },
//       { text: "Prime Academy", path: "/iitjee/prime-academy" },
//       { text: "Rao IIT Academy", path: "/iitjee/rao-iit-academy" },
//       { text: "Reliable Institute", path: "/iitjee/reliable-institute" },
//       { text: "Resonance Eduventures", path: "/iitjee/resonance" },
//       { text: "S. Chandrasekhar Academy", path: "/iitjee/s-chandrasekhar-academy" },
//       { text: "Sahil Study Circle", path: "/iitjee/sahil-study-circle" },
//       { text: "Shankar IAS JEE Programs", path: "/iitjee/shankar-ias-jee" },
//       { text: "Sri Chaitanya", path: "/iitjee/sri-chaitanya" },
//       { text: "Super 30", path: "/iitjee/super-30" },
//       { text: "Takshila Institute", path: "/iitjee/takshila-institute" },
//       { text: "TalentSprint", path: "/iitjee/talentsprint" },
//       { text: "Talent-Sindia", path: "/iitjee/talent-sindia" },
//       { text: "The Scholars Hub", path: "/iitjee/the-scholars-hub" },
//       { text: "Toppers Academy", path: "/iitjee/toppers-academy" },
//       { text: "Toppr", path: "/iitjee/toppr" },
//       { text: "Unacademy JEE", path: "/iitjee/unacademy-jee" },
//       { text: "Vedantu JEE", path: "/iitjee/vedantu-jee" },
//       { text: "Vibrant Academy", path: "/iitjee/vibrant-academy" },
//       { text: "Vidyamandir Classes", path: "/iitjee/vmc" },
//       { text: "Vision Infinity", path: "/iitjee/vision-infinity" }
//     ]
//   }
// ];

// // NEET DROPDOWN
// const NEET_CATEGORIES = [
//   {
//     text: "Top Coaching Institutes",
//     path: "/neet/top-coaching-institutes",
//     children: [
//       { text: "Aakash Institute", path: "/neet/aakash-institute" },
//       { text: "Aakash BYJU'S", path: "/neet/aakash-byjus" },
//       { text: "Allen Career Institute", path: "/neet/allen" },
//       { text: "Anand Institute of Mathematics", path: "/neet/anand-institute-of-mathematics" },
//       { text: "Aptitude Classes", path: "/neet/aptitude-classes" },
//       { text: "Arjuna NEET Academy", path: "/neet/arjuna-neet-academy" },
//       { text: "Bansal Classes", path: "/neet/bansal-classes" },
//       { text: "Biology by Dr. Ali", path: "/neet/biology-by-dr-ali" },
//       { text: "Brilliant Tutorials", path: "/neet/brilliant-tutorials" },
//       { text: "Career Point", path: "/neet/career-point" },
//       { text: "CatalyseR", path: "/neet/catalyser" },
//       { text: "Chem Academy", path: "/neet/chem-academy" },
//       { text: "Darwin Education", path: "/neet/darwin-education" },
//       { text: "Dronacharya NEET Academy", path: "/neet/dronacharya-neet-academy" },
//       { text: "Etoos India", path: "/neet/etoos-india" },
//       { text: "FIITJEE Medical", path: "/neet/fiitjee-medical" },
//       { text: "Gurukripa Career Institute", path: "/neet/gurukripa-career-institute" },
//       { text: "IIB Career Institute", path: "/neet/iib-career-institute" },
//       { text: "Institute of Biology", path: "/neet/institute-of-biology" },
//       { text: "JRS Tutorials", path: "/neet/jrs-tutorials" },
//       { text: "Motion Education", path: "/neet/motion-education" },
//       { text: "M. Prakash Institute", path: "/neet/m-prakash-institute" },
//       { text: "Narayana Coaching Centre", path: "/neet/narayana" },
//       { text: "Narayana eTechno School", path: "/neet/narayana-etechno" },
//       { text: "Nucleus Education", path: "/neet/nucleus-education" },
//       { text: "PACE IIT & Medical", path: "/neet/pace-iit-medical" },
//       { text: "Physics Wallah", path: "/neet/physics-wallah" },
//       { text: "Prachand NEET Academy", path: "/neet/prachand-neet-academy" },
//       { text: "Rao IIT Academy Medical", path: "/neet/rao-iit-academy-medical" },
//       { text: "Reliable Institute", path: "/neet/reliable-institute" },
//       { text: "Resonance Eduventures", path: "/neet/resonance" },
//       { text: "Saksham Academy", path: "/neet/saksham-academy" },
//       { text: "Sri Chaitanya", path: "/neet/sri-chaitanya" },
//       { text: "Super 30", path: "/neet/super-30" },
//       { text: "Takshila Institute", path: "/neet/takshila-institute" },
//       { text: "Target PMT", path: "/neet/target-pmt" },
//       { text: "Toppr NEET", path: "/neet/toppr-neet" },
//       { text: "Unacademy NEET", path: "/neet/unacademy-neet" },
//       { text: "Vaidik Academy", path: "/neet/vaidik-academy" },
//       { text: "Vedantu NEET", path: "/neet/vedantu-neet" },
//       { text: "Vibrant Academy", path: "/neet/vibrant-academy" },
//       { text: "Vidyamandir Classes (VMC)", path: "/neet/vmc" },
//       { text: "Vision NEET Academy", path: "/neet/vision-neet-academy" }
//     ]
//   }
// ];

// const navItems = [
//   { path: "/mentors", text: "Your Mentor" },
//   {
//     path: "/testimonials",
//     text: "Write Reviews",
//     dropdown: [
//       { text: "UPSC", path: "/upsc", children: UPSC_CATEGORIES },
//       { text: "IIT JEE", path: "/iitjee", children: IITJEE_CATEGORIES },
//       { text: "NEET", path: "/neet", children: NEET_CATEGORIES },
//     ],
//   },
//   { path: "/mains-programs", text: "Our Programs" },
//   { path: "/testimonials", text: "Our Testimonials" },
//   { path: "/contactus", text: "Contact Us" },
// ];

// // Flatten for search
// const allNavItems = flattenNavItems(navItems);

// const getUserInitials = (user) => {
//   const name = getUserDisplayName(user);
//   if (!name || name === "User") return null;

//   const initials = name
//     .trim()
//     .split(/\s+/)
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((part) => part.charAt(0).toUpperCase())
//     .join("");

//   return initials || null;
// };

// // ---------- Multi‑column dropdown components (unchanged) ----------
// const DesktopDropdownItem = ({ item, mainColor, hoverColor }) => {
//   const [isHovered, setIsHovered] = useState(false);
//   const hasChildren = item.children && item.children.length > 0;
//   const ITEMS_PER_COLUMN = 15;

//   if (!hasChildren) {
//     return (
//       <Link
//         to={item.path}
//         className="block px-4 py-2 text-sm whitespace-nowrap hover:bg-purple-50 transition-colors"
//         style={{ color: mainColor }}
//       >
//         {item.text}
//       </Link>
//     );
//   }

//   const needsMultiColumn = item.children.length > ITEMS_PER_COLUMN;
//   const columns = needsMultiColumn ? chunkArray(item.children, ITEMS_PER_COLUMN) : [item.children];
//   const columnCount = columns.length;

//   return (
//     <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
//       <div
//         className="flex justify-between items-center px-4 py-2 text-sm hover:bg-purple-50 cursor-pointer"
//         style={{ color: mainColor }}
//       >
//         <span>{item.text}</span>
//         <ChevronRight size={14} className="ml-2" />
//       </div>
//       <div
//         aria-hidden={!isHovered}
//         className={`absolute left-full top-0 ml-1 z-30 bg-white shadow-lg border border-purple-100 transition-all duration-200 ease-out ${
//           needsMultiColumn ? "w-auto" : "w-56"
//         } ${isHovered ? "visible translate-x-0 scale-100 opacity-100" : "invisible -translate-x-1 scale-[0.98] opacity-0 pointer-events-none"}`}
//       >
//           <div
//             className={`grid ${needsMultiColumn ? `grid-cols-${columnCount}` : ""} gap-1 p-1`}
//             style={needsMultiColumn ? { gridTemplateColumns: `repeat(${columnCount}, minmax(200px, auto))` } : {}}
//           >
//             {columns.map((column, colIdx) => (
//               <div key={colIdx} className="flex flex-col">
//                 {column.map((child, idx) => (
//                   <DesktopDropdownItem key={idx} item={child} mainColor={mainColor} hoverColor={hoverColor} />
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>
//     </div>
//   );
// };

// const DesktopDropdown = ({ trigger, items, mainColor, hoverColor }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const ITEMS_PER_COLUMN = 15;
//   const needsMultiColumn = items.length > ITEMS_PER_COLUMN;
//   const columns = needsMultiColumn ? chunkArray(items, ITEMS_PER_COLUMN) : [items];
//   const columnCount = columns.length;

//   return (
//     <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
//       <button
//         type="button"
//         onClick={() => setIsOpen((open) => !open)}
//         aria-expanded={isOpen}
//         aria-haspopup="menu"
//         className="flex items-center gap-1 rounded-md px-3 py-2 font-semibold whitespace-nowrap text-purple-700 transition-colors duration-200 hover:bg-purple-50 hover:text-purple-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
//       >
//         {trigger.text}
//         <ChevronDown size={16} className={`transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""}`} />
//       </button>
//       <div
//         aria-hidden={!isOpen}
//         className={`absolute left-0 mt-1 z-20 bg-white shadow-lg border border-purple-100 transition-all duration-200 ease-out ${
//           needsMultiColumn ? "w-auto" : "w-56"
//         } ${isOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0 pointer-events-none"}`}
//       >
//           <div
//             className={`grid ${needsMultiColumn ? `grid-cols-${columnCount}` : ""} gap-1 p-1`}
//             style={needsMultiColumn ? { gridTemplateColumns: `repeat(${columnCount}, minmax(200px, auto))` } : {}}
//           >
//             {columns.map((column, colIdx) => (
//               <div key={colIdx} className="flex flex-col">
//                 {column.map((item, idx) =>
//                   item.children ? (
//                     <DesktopDropdownItem key={idx} item={item} mainColor={mainColor} hoverColor={hoverColor} />
//                   ) : (
//                     <Link
//                       key={idx}
//                       to={item.path}
//                       className="block px-4 py-2 text-sm hover:bg-purple-50 transition-colors whitespace-nowrap"
//                       style={{ color: mainColor }}
//                     >
//                       {item.text}
//                     </Link>
//                   )
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//     </div>
//   );
// };

// // ---------- Mobile components (unchanged) ----------
// const MobileAccordion = ({ item, mainColor, level = 0 }) => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const hasDropdown = item.dropdown && item.dropdown.length > 0;
//   if (!hasDropdown) {
//     return (
//       <Link to={item.path} style={{ color: mainColor }} className="block p-3 rounded-md hover:bg-purple-50 font-semibold">
//         {item.text}
//       </Link>
//     );
//   }
//   return (
//     <div>
//       <button
//         onClick={() => setIsExpanded(!isExpanded)}
//         className="flex justify-between items-center w-full p-3 rounded-md hover:bg-purple-50 font-semibold"
//         style={{ color: mainColor }}
//       >
//         <span>{item.text}</span>
//         <ChevronDown size={18} className={`transition-transform duration-300 ease-out ${isExpanded ? "rotate-180" : ""}`} />
//       </button>
//       <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
//         <div className="min-h-0 overflow-hidden">
//           <div className="ml-4 space-y-1 border-l-2 border-purple-200 pl-2 pt-1">
//             {item.dropdown.map((subItem, idx) => (
//               <MobileRecursiveItem key={idx} item={subItem} mainColor={mainColor} level={level + 1} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const MobileRecursiveItem = ({ item, mainColor, level }) => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const hasChildren = item.children && item.children.length > 0;
//   if (!hasChildren) {
//     return (
//       <Link to={item.path} className="block p-2 rounded-md hover:bg-purple-50" style={{ color: mainColor }}>
//         {item.text}
//       </Link>
//     );
//   }
//   return (
//     <div>
//       <button
//         onClick={() => setIsExpanded(!isExpanded)}
//         className="flex justify-between items-center w-full p-2 rounded-md hover:bg-purple-50"
//         style={{ color: mainColor }}
//       >
//         <span>{item.text}</span>
//         <ChevronDown size={14} className={`transition-transform duration-300 ease-out ${isExpanded ? "rotate-180" : ""}`} />
//       </button>
//       <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
//         <div className="min-h-0 overflow-hidden">
//           <div className="ml-4 space-y-1 border-l border-purple-200 pl-2 pt-1">
//             {item.children.map((child, idx) => (
//               <MobileRecursiveItem key={idx} item={child} mainColor={mainColor} level={level + 1} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ---------- Search Modal ----------
// const SearchModal = ({ isOpen, onClose, items, mainColor }) => {
//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (query.trim() === "") {
//       setResults([]);
//       return;
//     }
//     const lowerQuery = query.toLowerCase();
//     const filtered = items.filter(item =>
//       item.text.toLowerCase().includes(lowerQuery)
//     );
//     setResults(filtered.slice(0, 10));
//   }, [query, items]);

//   const handleSelect = (path) => {
//     navigate(path);
//     onClose();
//     setQuery("");
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-sm">
//       <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">
//         <div className="p-4 border-b border-gray-200 flex justify-between items-center">
//           <h3 className="text-lg font-semibold" style={{ color: mainColor }}>Search</h3>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
//             <X size={20} />
//           </button>
//         </div>
//         <div className="p-4">
//           <input
//             type="text"
//             placeholder="Type to search coachings, mentors, subjects, reviews..."
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             autoFocus
//           />
//           <div className="mt-4 max-h-96 overflow-y-auto">
//             {results.length === 0 && query && (
//               <p className="text-gray-500 text-center py-4">No results found</p>
//             )}
//             {results.map((item, idx) => (
//               <button
//                 key={idx}
//                 onClick={() => handleSelect(item.path)}
//                 className="w-full text-left px-3 py-2 hover:bg-purple-50 rounded-md transition-colors"
//               >
//                 <span className="font-medium" style={{ color: mainColor }}>{item.text}</span>
//                 <span className="text-xs text-gray-400 block truncate">{item.path}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ---------- Main Navbar ----------
// const Navbar = ({ currentUser, setCurrentUser }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [showAuth, setShowAuth] = useState(false);
//   const [authOptions, setAuthOptions] = useState({});
//   const [showSearch, setShowSearch] = useState(false);
//   const [isVisible, setIsVisible] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const location = useLocation();
//   const navigate = useNavigate();

//   const mainColor = "#9929EA";
//   const hoverColor = "#B454FF";

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;
//       if (currentScrollY < lastScrollY || currentScrollY < 10) setIsVisible(true);
//       else if (currentScrollY > lastScrollY && currentScrollY > 100) {
//         setIsVisible(false);
//         setIsOpen(false);
//       }
//       setLastScrollY(currentScrollY);
//     };
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   useEffect(() => {
//     const handleOpenLoginModal = () => setShowAuth(true);
//     const handleOpenMentorRegisterModal = (event) => {
//       setAuthOptions({
//         initialRole: event.detail?.role || "mentor",
//         initialIsLogin: event.detail?.mode !== "register",
//       });
//       setShowAuth(true);
//     };
//     window.addEventListener("openLoginModal", handleOpenLoginModal);
//     window.addEventListener("openMentorRegisterModal", handleOpenMentorRegisterModal);
//     return () => {
//       window.removeEventListener("openLoginModal", handleOpenLoginModal);
//       window.removeEventListener("openMentorRegisterModal", handleOpenMentorRegisterModal);
//     };
//   }, []);

//   useEffect(() => {
//     setIsOpen(false);
//   }, [location.pathname]);

//   useEffect(() => {
//     if (location.pathname === "/" && new URLSearchParams(location.search).get("auth") === "login") {
//       setShowAuth(true);
//       navigate("/", { replace: true });
//     }
//   }, [location.pathname, location.search, navigate]);

//   useEffect(() => {
//     document.body.style.overflow = isOpen ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [isOpen]);

//   return (
//     <>
//       <nav
//         className={`bg-white/95 backdrop-blur-md px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-2 sm:py-3 md:py-4 shadow-lg border-b border-purple-100 fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out transform ${
//           isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
//         } hover:shadow-xl hover:bg-white`}
//       >
//         <div className="flex justify-between items-center max-w-7xl mx-auto">
//           {/* Logo */}
//           <Link to="/" className="flex items-center flex-shrink-0 h-10 overflow-hidden gap-2">
//             {/* <img
//               src={ms_logo}
//               alt="Mentorsir Logo"
//               className="object-contain transition-transform duration-300 hover:scale-105"
//               style={{ height: "45px", width: "auto", transform: "translateY(2px)" }}
//             /> */}
//             <img
//               src={mentorsir_logo}
//               alt="Mentorsir Logo"
//               className="object-contain transition-transform duration-300 hover:scale-105"
//               style={{ height: "30px", width: "auto", transform: "translateY(2px)" }}
//             />
//           </Link>

//           {/* Desktop Menu - reduced gap */}
//           <ul className="hidden lg:flex flex-1 min-w-0 justify-center gap-1 xl:gap-2 text-sm xl:text-base">
//             {navItems.map((item, idx) => {
//               if (item.dropdown) {
//                 return (
//                   <li key={idx}>
//                     <DesktopDropdown trigger={item} items={item.dropdown} mainColor={mainColor} hoverColor={hoverColor} />
//                   </li>
//                 );
//               }
//               const isActive = location.pathname === item.path;
//               return (
//                 <li key={idx}>
//                   <Link
//                     to={item.path}
//                     className={`inline-block min-w-fit rounded-md px-3 py-2 font-semibold whitespace-nowrap text-purple-700 transition-colors duration-200 hover:bg-purple-50 hover:text-purple-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 ${
//                       isActive ? "font-bold" : "font-semibold"
//                     }`}
//                   >
//                     {item.text}
//                   </Link>
//                 </li>
//               );
//             })}
//           </ul>

//           {/* Desktop Right Icons: Search + User/Login */}
//           <div className="hidden lg:flex items-center gap-3">
//             {/* Search Icon */}
//             <button
//               type="button"
//               onClick={() => setShowSearch(true)}
//               aria-label="Search"
//               title="Search"
//               className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
//               style={{
//                 background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
//                 borderColor: `${mainColor}30`,
//               }}
//             >
//               <Search className="w-5 h-5" style={{ color: mainColor }} />
//             </button>

//             {/* User / Login */}
//             {currentUser ? (
//               <button
//                 type="button"
//                 onClick={() => navigate(getDashboardPath(currentUser))}
//                 className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
//                 style={{
//                   background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
//                   borderColor: `${mainColor}30`,
//                 }}
//                 title="Open dashboard"
//                 aria-label="Open dashboard"
//               >
//                 {getUserInitials(currentUser) ? (
//                   <span className="text-sm font-extrabold tracking-wide" style={{ color: mainColor }}>
//                     {getUserInitials(currentUser)}
//                   </span>
//                 ) : (
//                   <User className="w-5 h-5" style={{ color: mainColor }} />
//                 )}
//               </button>
//             ) : (
//               <div
//                 className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
//                 style={{
//                   background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
//                   borderColor: `${mainColor}30`,
//                 }}
//                 onClick={() => setShowAuth(true)}
//               >
//                 <User className="w-5 h-5" style={{ color: mainColor }} />
//               </div>
//             )}
//           </div>

//           {/* Mobile Right Section */}
//           <div className="lg:hidden flex items-center gap-2">
//             <button onClick={() => setShowSearch(true)} className="p-2 rounded-full hover:bg-purple-50 transition-colors">
//               <Search size={20} color={mainColor} />
//             </button>
//             {currentUser ? (
//               <button
//                 type="button"
//                 onClick={() => {
//                   navigate(getDashboardPath(currentUser));
//                   setIsOpen(false);
//                 }}
//                 className="w-9 h-9 rounded-full flex items-center justify-center border-2 border-purple-700 text-purple-700 transition-colors duration-300 hover:bg-purple-50"
//                 title="Open dashboard"
//                 aria-label="Open dashboard"
//               >
//                 {getUserInitials(currentUser) ? (
//                   <span className="text-xs font-extrabold tracking-wide">{getUserInitials(currentUser)}</span>
//                 ) : (
//                   <User size={19} />
//                 )}
//               </button>
//             ) : (
//               <button
//                 onClick={() => setShowAuth(true)}
//                 className="h-9 px-4 rounded-full font-semibold text-sm bg-purple-700 text-white transition-colors duration-300 hover:bg-purple-600"
//               >
//                 Login
//               </button>
//             )}
//             <button
//               type="button"
//               className="p-2 hover:bg-purple-50 rounded-md transition-colors duration-200"
//               onClick={() => setIsOpen(!isOpen)}
//               aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
//               aria-expanded={isOpen}
//             >
//               {isOpen ? <X size={24} color={mainColor} /> : <Menu size={24} color={mainColor} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <>
//             <button type="button" aria-label="Close navigation menu" onClick={() => setIsOpen(false)} className="lg:hidden fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-[2px]" />
//             <div className="lg:hidden absolute top-full left-0 right-0 z-50 border-t border-purple-100 bg-white p-4 shadow-2xl text-base max-h-[calc(100vh-7rem)] overflow-y-auto">
//             {navItems.map((item, idx) => {
//               if (item.dropdown) return <MobileAccordion key={idx} item={item} mainColor={mainColor} />;
//               const isActive = location.pathname === item.path;
//               return (
//                 <Link
//                   key={idx}
//                   to={item.path}
//                   style={{ color: mainColor }}
//                   className={`block p-3 rounded-md hover:bg-purple-50 border-b border-gray-100 last:border-0 ${
//                     isActive ? "font-bold" : "font-semibold"
//                   }`}
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {item.text}
//                 </Link>
//               );
//             })}
//             </div>
//           </>
//         )}
//       </nav>

//       <SearchModal isOpen={showSearch} onClose={() => setShowSearch(false)} items={allNavItems} mainColor={mainColor} />
//       {showAuth && (
//         <AuthModal
//           {...authOptions}
//           onClose={() => setShowAuth(false)}
//           setCurrentUser={setCurrentUser}
//         />
//       )}
//     </>
//   );
// };

// export default Navbar;




// // import React, { useState, useEffect } from "react";
// // import { Menu, X, User, ChevronDown, ChevronRight } from "lucide-react";
// // import { Link, useLocation, useNavigate } from "react-router-dom";
// // import AuthModal from "./Auth/AuthModal";
// // import ms_logo from "../assets/logo/ms_new_logo.png";

// // // ---------- Dropdown Data ----------
// // const coachingCategories = [
// //   { text: "Vajiram and Ravi", path: "/coachings/vajiram-and-ravi" },
// //   { text: "Dristi", path: "/coachings/dristi" },
// //   { text: "Next IAS", path: "/coachings/next-ias" },
// //   { text: "Vision IAS", path: "/coachings/vision-ias" },
// //   { text: "SRIRAM IAS", path: "/coachings/sriram-ias" },
// //   { text: "Unacademy online + offline", path: "/coachings/unacademy" },
// //   { text: "PW Only IAS", path: "/coachings/pw-only-ias" },
// //   { text: "Saarthi IAS", path: "/coachings/saarthi-ias" },
// //   { text: "Shankar IAS", path: "/coachings/shankar-ias" },
// //   { text: "Forum IAS", path: "/coachings/forum-ias" },
// //   { text: "Lukman IAS", path: "/coachings/lukman-ias" },
// //   { text: "Vajirao and Reddy IAS Institute", path: "/coachings/vajirao-reddy" },
// //   { text: "Subhra Ranjan IAS", path: "/coachings/subhra-ranjan" },
// // ];

// // const subjectsCategories = [
// //   { text: "GS1", path: "/subjects/gs1" },
// //   { text: "GS2", path: "/subjects/gs2" },
// //   { text: "GS3", path: "/subjects/gs3" },
// //   { text: "GS4", path: "/subjects/gs4" },
// //   { text: "Current affairs", path: "/subjects/current-affairs",
// //     children: [
// //       { text: "Dipin Sir", path: "/subjects/current-affairs/dipin-sir" },
// //     ]
// //   },
// //   {
// //     text: "Optional",
// //     children: [
// //       {
// //         text: "PSIR",
// //         children: [
// //           { text: "Subhra Ranjan IAS", path: "/coachings/subhra-ranjan-ias" },
// //           { text: "Plutus IAS", path: "/coachings/plutus-ias" },
// //           { text: "Sarswati IAS", path: "/coachings/sarswati-ias" },
// //           { text: "Tathastu IAS", path: "/coachings/tathastu-ias" },
// //         ],
// //       },
// //       {
// //         text: "Sociology",
// //         children: [
// //           { text: "Praveen Kishore - NICE IAS", path: "/coachings/nice-ias" },
// //           { text: "Vikash Ranjan - TRIUMPH IAS", path: "/coachings/triumph-ias" },
// //           { text: "Sarrthi IAS Pranay Aggarwal", path: "/coachings/sarrthi-ias" },
// //         ],
// //       },
// //       { text: "Anthropology", path: "/subjects/anthropology" },
// //       { text: "Public Administration", path: "/subjects/public-administration" },
// //       { text: "Philosophy", path: "/subjects/philosophy" },
// //       { text: "Mathematics", path: "/subjects/mathematics" },
// //     ],
// //   },
// //   { text: "Essay", path: "/subjects/essay" },
// //   { text: "CSAT", path: "/subjects/csat" },
// // ];

// // const navItems = [
// //   { path: "/mains-programs", text: "Our Programs" },
// //   {
// //     path: "/coachings",
// //     text: "Coachings",
// //     dropdown: coachingCategories,
// //   },
// //   {
// //     path: "/subjects",
// //     text: "Subjects",
// //     dropdown: subjectsCategories,
// //   },
// //   { path: "/mentors", text: "Meet Mentors" },
// //   { path: "/testimonials", text: "Our Testimonials" },
// //   { path: "/contactus", text: "Contact Us" },
// //   {
// //     path: "https://ms-test-portal.vercel.app/login",
// //     text: "Test",
// //     external: true,
// //   },
// // ];

// // // ---------- Helper: Recursive Dropdown Item (Desktop) ----------
// // const DesktopDropdownItem = ({ item, mainColor, hoverColor }) => {
// //   const [isHovered, setIsHovered] = useState(false);
// //   const hasChildren = item.children && item.children.length > 0;

// //   if (!hasChildren) {
// //     return (
// //       <Link
// //         to={item.path}
// //         className="block px-4 py-2 text-sm whitespace-nowrap hover:bg-purple-50 transition-colors"
// //         style={{ color: mainColor }}
// //       >
// //         {item.text}
// //       </Link>
// //     );
// //   }

// //   return (
// //     <div
// //       className="relative"
// //       onMouseEnter={() => setIsHovered(true)}
// //       onMouseLeave={() => setIsHovered(false)}
// //     >
// //       <div
// //         className="flex justify-between items-center px-4 py-2 text-sm hover:bg-purple-50 cursor-pointer"
// //         style={{ color: mainColor }}
// //       >
// //         <span>{item.text}</span>
// //         <ChevronRight size={14} className="ml-2" />
// //       </div>
// //       {isHovered && (
// //         <div className="absolute left-full top-0 ml-1 w-56 bg-white rounded-md shadow-lg border border-purple-100 z-20 py-1">
// //           {item.children.map((child, idx) => (
// //             <DesktopDropdownItem
// //               key={idx}
// //               item={child}
// //               mainColor={mainColor}
// //               hoverColor={hoverColor}
// //             />
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // // ---------- Desktop Dropdown Main Component ----------
// // const DesktopDropdown = ({ trigger, items, mainColor, hoverColor }) => {
// //   const [isOpen, setIsOpen] = useState(false);

// //   return (
// //     <div
// //       className="relative"
// //       onMouseEnter={() => setIsOpen(true)}
// //       onMouseLeave={() => setIsOpen(false)}
// //     >
// //       <Link
// //         to={trigger.path}
// //         style={{ color: mainColor }}
// //         className="flex items-center gap-1 transition-all duration-300 hover:text-purple-500
// //                    whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
// //                    hover:scale-105 hover:shadow-md transform ease-out font-semibold"
// //       >
// //         {trigger.text}
// //         <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
// //       </Link>
// //       {isOpen && (
// //         <div className="absolute left-0 mt-1 w-56 bg-white rounded-md shadow-lg border border-purple-100 z-20 py-1">
// //           {items.map((item, idx) => {
// //             if (item.children) {
// //               return (
// //                 <DesktopDropdownItem
// //                   key={idx}
// //                   item={item}
// //                   mainColor={mainColor}
// //                   hoverColor={hoverColor}
// //                 />
// //               );
// //             }
// //             return (
// //               <Link
// //                 key={idx}
// //                 to={item.path}
// //                 className="block px-4 py-2 text-sm hover:bg-purple-50 transition-colors"
// //                 style={{ color: mainColor }}
// //               >
// //                 {item.text}
// //               </Link>
// //             );
// //           })}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // // ---------- Mobile Accordion Component ----------
// // const MobileAccordion = ({ item, mainColor, level = 0 }) => {
// //   const [isExpanded, setIsExpanded] = useState(false);
// //   const hasDropdown = item.dropdown && item.dropdown.length > 0;

// //   if (!hasDropdown) {
// //     return (
// //       <Link
// //         to={item.path}
// //         style={{ color: mainColor }}
// //         className="block p-3 rounded-md hover:bg-purple-50 font-semibold"
// //       >
// //         {item.text}
// //       </Link>
// //     );
// //   }

// //   return (
// //     <div>
// //       <button
// //         onClick={() => setIsExpanded(!isExpanded)}
// //         className="flex justify-between items-center w-full p-3 rounded-md hover:bg-purple-50 font-semibold"
// //         style={{ color: mainColor }}
// //       >
// //         <span>{item.text}</span>
// //         <ChevronDown size={18} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
// //       </button>
// //       {isExpanded && (
// //         <div className="ml-4 pl-2 border-l-2 border-purple-200 space-y-1">
// //           {item.dropdown.map((subItem, idx) => (
// //             <MobileRecursiveItem
// //               key={idx}
// //               item={subItem}
// //               mainColor={mainColor}
// //               level={level + 1}
// //             />
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // const MobileRecursiveItem = ({ item, mainColor, level }) => {
// //   const [isExpanded, setIsExpanded] = useState(false);
// //   const hasChildren = item.children && item.children.length > 0;

// //   if (!hasChildren) {
// //     return (
// //       <Link
// //         to={item.path}
// //         className="block p-2 rounded-md hover:bg-purple-50"
// //         style={{ color: mainColor }}
// //       >
// //         {item.text}
// //       </Link>
// //     );
// //   }

// //   return (
// //     <div>
// //       <button
// //         onClick={() => setIsExpanded(!isExpanded)}
// //         className="flex justify-between items-center w-full p-2 rounded-md hover:bg-purple-50"
// //         style={{ color: mainColor }}
// //       >
// //         <span>{item.text}</span>
// //         <ChevronDown size={14} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
// //       </button>
// //       {isExpanded && (
// //         <div className="ml-4 pl-2 border-l border-purple-200 space-y-1">
// //           {item.children.map((child, idx) => (
// //             <MobileRecursiveItem
// //               key={idx}
// //               item={child}
// //               mainColor={mainColor}
// //               level={level + 1}
// //             />
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // // ---------- Main Navbar Component ----------
// // const Navbar = ({ currentUser, setCurrentUser }) => {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [showAuth, setShowAuth] = useState(false);
// //   const [isVisible, setIsVisible] = useState(true);
// //   const [lastScrollY, setLastScrollY] = useState(0);
// //   const location = useLocation();
// //   const navigate = useNavigate();

// //   const mainColor = "#9929EA";
// //   const hoverColor = "#B454FF";

// //   // Scroll hide/show logic
// //   useEffect(() => {
// //     const handleScroll = () => {
// //       const currentScrollY = window.scrollY;
// //       if (currentScrollY < lastScrollY || currentScrollY < 10) {
// //         setIsVisible(true);
// //       } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
// //         setIsVisible(false);
// //         setIsOpen(false);
// //       }
// //       setLastScrollY(currentScrollY);
// //     };
// //     window.addEventListener("scroll", handleScroll, { passive: true });
// //     return () => window.removeEventListener("scroll", handleScroll);
// //   }, [lastScrollY]);

// //   // Listen for custom login modal event
// //   useEffect(() => {
// //     const handleOpenLoginModal = () => setShowAuth(true);
// //     window.addEventListener("openLoginModal", handleOpenLoginModal);
// //     return () => window.removeEventListener("openLoginModal", handleOpenLoginModal);
// //   }, []);

// //   return (
// //     <>
// //       <nav
// //         className={`bg-white/95 backdrop-blur-md
// //                      px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16
// //                      py-2 sm:py-3 md:py-4
// //                      shadow-lg border-b border-purple-100
// //                      fixed top-0 left-0 right-0 z-50 
// //                      transition-all duration-500 ease-out transform
// //                      ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
// //                      hover:shadow-xl hover:bg-white`}
// //       >
// //         <div className="flex justify-between items-center max-w-7xl mx-auto">
// //           {/* Logo */}
// //           <Link to="/" className="flex items-center flex-shrink-0 h-10 overflow-hidden">
// //             <img
// //               src={ms_logo}
// //               alt="Mentorsir Logo"
// //               className="object-contain transition-transform duration-300 hover:scale-105"
// //               style={{ height: "40px", width: "auto", transform: "translateY(2px)" }}
// //             />
// //           </Link>

// //           {/* Desktop Menu */}
// //           <ul className="hidden lg:flex lg:gap-6 xl:gap-8 text-base lg:text-lg xl:text-xl">
// //             {navItems.map((item, idx) => {
// //               if (item.dropdown) {
// //                 return (
// //                   <li key={idx}>
// //                     <DesktopDropdown
// //                       trigger={item}
// //                       items={item.dropdown}
// //                       mainColor={mainColor}
// //                       hoverColor={hoverColor}
// //                     />
// //                   </li>
// //                 );
// //               }
// //               const isActive = location.pathname === item.path;
// //               return (
// //                 <li key={idx}>
// //                   <Link
// //                     to={item.path}
// //                     style={{ color: mainColor }}
// //                     className={`transition-all duration-300 hover:text-purple-500
// //                                whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
// //                                hover:scale-105 hover:shadow-md transform ease-out
// //                                inline-block min-w-fit
// //                                ${isActive ? "font-bold" : "font-semibold"}`}
// //                   >
// //                     {item.text}
// //                   </Link>
// //                 </li>
// //               );
// //             })}
// //           </ul>

// //           {/* Desktop Auth Buttons */}
// //           {currentUser ? (
// //             <div className="hidden lg:flex items-center gap-4">
// //               <button
// //                 onClick={() => {
// //                   logout();
// //                   setCurrentUser(null);
// //                   navigate("/");
// //                 }}
// //                 className="h-10 px-6 rounded-full font-semibold text-base
// //                           transition-all duration-300 flex-shrink-0 flex items-center
// //                           hover:scale-105 hover:shadow-lg transform ease-out"
// //                 style={{ backgroundColor: mainColor, color: "#fff" }}
// //                 onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
// //                 onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = mainColor)}
// //               >
// //                 Logout
// //               </button>
// //               <div className="relative">
// //                 <div
// //                   className="w-10 h-10 rounded-full flex items-center justify-center
// //                            bg-gradient-to-br from-white/20 to-white/5
// //                            backdrop-blur-md border border-white/30
// //                            shadow-lg hover:shadow-xl
// //                            transition-all duration-300 hover:scale-105
// //                            cursor-pointer"
// //                   style={{
// //                     background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
// //                     borderColor: `${mainColor}30`,
// //                   }}
// //                 >
// //                   <span className="font-bold text-base uppercase" style={{ color: mainColor }}>
// //                     {currentUser.name?.charAt(0) || ""}
// //                     {currentUser.lastname?.charAt(0) || ""}
// //                   </span>
// //                 </div>
// //               </div>
// //             </div>
// //           ) : (
// //             <div className="hidden lg:flex items-center gap-4">
// //               <div
// //                 className="w-10 h-10 rounded-full flex items-center justify-center
// //                          bg-gradient-to-br from-white/20 to-white/5
// //                          backdrop-blur-md border border-white/30
// //                          shadow-lg hover:shadow-xl
// //                          transition-all duration-300 hover:scale-105
// //                          cursor-pointer"
// //                 style={{
// //                   background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
// //                   borderColor: `${mainColor}30`,
// //                 }}
// //                 onClick={() => setShowAuth(true)}
// //               >
// //                 <User className="w-5 h-5" style={{ color: mainColor }} />
// //               </div>
// //             </div>
// //           )}

// //           {/* Mobile Auth + Menu Toggle */}
// //           <div className="lg:hidden flex items-center gap-2">
// //             {currentUser ? (
// //               <button
// //                 onClick={() => {
// //                   logout();
// //                   setCurrentUser(null);
// //                   setIsOpen(false);
// //                   navigate("/");
// //                 }}
// //                 className="h-9 px-4 rounded-full font-semibold text-sm
// //                            bg-purple-700 text-white
// //                            transition-colors duration-300 hover:bg-purple-600"
// //               >
// //                 Logout
// //               </button>
// //             ) : (
// //               <button
// //                 onClick={() => setShowAuth(true)}
// //                 disabled
// //                 className="h-9 px-4 rounded-full font-semibold text-sm
// //                            bg-purple-700 text-white
// //                            transition-colors duration-300 hover:bg-purple-600"
// //               >
// //                 Login
// //               </button>
// //             )}
// //             <button
// //               className="p-1 hover:bg-purple-50 rounded-md transition-colors duration-200"
// //               onClick={() => setIsOpen(!isOpen)}
// //             >
// //               {isOpen ? <X size={24} color={mainColor} /> : <Menu size={24} color={mainColor} />}
// //             </button>
// //           </div>
// //         </div>

// //         {/* Mobile Menu (Accordion Style) */}
// //         {isOpen && (
// //           <div
// //             className="lg:hidden mt-4 mx-4 bg-white rounded-lg p-4 shadow-lg border border-gray-100
// //                        text-base max-h-screen overflow-y-auto"
// //           >
// //             {navItems.map((item, idx) => {
// //               if (item.dropdown) {
// //                 return (
// //                   <MobileAccordion key={idx} item={item} mainColor={mainColor} />
// //                 );
// //               }
// //               const isActive = location.pathname === item.path;
// //               return (
// //                 <Link
// //                   key={idx}
// //                   to={item.path}
// //                   style={{ color: mainColor }}
// //                   className={`block p-3 rounded-md hover:bg-purple-50 border-b border-gray-100 last:border-0
// //                              ${isActive ? "font-bold" : "font-semibold"}`}
// //                   onClick={() => setIsOpen(false)}
// //                 >
// //                   {item.text}
// //                 </Link>
// //               );
// //             })}
// //           </div>
// //         )}
// //       </nav>

// //       {/* Auth Modal */}
// //       {showAuth && <AuthModal onClose={() => setShowAuth(false)} setCurrentUser={setCurrentUser} />}
// //     </>
// //   );
// // };

// // export default Navbar;


// // // import React, { useState, useEffect } from "react";
// // // import { Menu, X, User } from "lucide-react";
// // // import { Link, useLocation, useNavigate } from "react-router-dom";
// // // import AuthModal from "./Auth/AuthModal";
// // // // import mentorsir_logo from "../assets/logo/mentorsir_logo.png";
// // // import ms_logo from "../assets/logo/ms_new_logo.png";

// // // const Navbar = ({ currentUser, setCurrentUser }) => {
// // //   const [isOpen, setIsOpen] = useState(false);
// // //   const [showAuth, setShowAuth] = useState(false);
// // //   const [isVisible, setIsVisible] = useState(true);
// // //   const [lastScrollY, setLastScrollY] = useState(0);
// // //   const location = useLocation();
// // //   const navigate = useNavigate();

// // //   const mainColor = "#9929EA";
// // //   const hoverColor = "#B454FF";

// // //   const navItems = [
// // //     { path: "/mains-programs", text: "Our Programs" },
// // //     { path: "/coachings", text: "Coachings",
// // //        categories: [
// // //       { text: "JEE", path: "/coachings/jee" },
// // //       { text: "NEET", path: "/coachings/neet" },
// // //       { text: "CUET", path: "/coachings/cuet" },
// // //       { text: "Foundation", path: "/coachings/foundation" },
// // //     ],
// // //     },
// // //     { path: "/subjects", text: "Subjects",
// // //        categories: [
// // //       { text: "JEE", path: "/coachings/jee" },
// // //       { text: "NEET", path: "/coachings/neet" },
// // //       { text: "CUET", path: "/coachings/cuet" },
// // //       { text: "Foundation", path: "/coachings/foundation" },
// // //     ],
// // //      },
// // //     { path: "/mentors", text: "Meet Mentors" },
// // //     { path: "/testimonials", text: "Our Testimonials" },
// // //     { path: "/contactus", text: "Contact Us" },
// // //     {
// // //       path: "https://ms-test-portal.vercel.app/login",
// // //       text: "Test",
// // //       external: true,
// // //     },
// // //   ];

// // //   useEffect(() => {
// // //     const handleScroll = () => {
// // //       const currentScrollY = window.scrollY;
// // //       if (currentScrollY < lastScrollY || currentScrollY < 10) {
// // //         setIsVisible(true);
// // //       } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
// // //         setIsVisible(false);
// // //         setIsOpen(false);
// // //       }
// // //       setLastScrollY(currentScrollY);
// // //     };

// // //     window.addEventListener("scroll", handleScroll, { passive: true });
// // //     return () => window.removeEventListener("scroll", handleScroll);
// // //   }, [lastScrollY]);

// // //   // Listen for custom event to open login modal
// // //   useEffect(() => {
// // //     const handleOpenLoginModal = () => {
// // //       setShowAuth(true);
// // //     };
// // //     window.addEventListener("openLoginModal", handleOpenLoginModal);
// // //     return () =>
// // //       window.removeEventListener("openLoginModal", handleOpenLoginModal);
// // //   }, []);

  

// // //   return (
// // //     <>
// // //       <nav
// // //         className={`bg-white/95 backdrop-blur-md
// // //                      px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16
// // //                      py-2 sm:py-3 md:py-4
// // //                      shadow-lg border-b border-purple-100
// // //                      fixed top-0 left-0 right-0 z-50 
// // //                      transition-all duration-500 ease-out transform
// // //                      ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
// // //                      hover:shadow-xl hover:bg-white`}
// // //       >
// // //         <div className="flex justify-between items-center max-w-7xl mx-auto">
// // //           {/* Logo */}
// // //           <Link
// // //             to="/"
// // //             className="flex items-center flex-shrink-0 h-10 overflow-hidden"
// // //           >
// // //             <img
// // //               src={ms_logo}
// // //               alt="Mentorsir Logo"
// // //               className="object-contain transition-transform duration-300 hover:scale-105"
// // //               style={{
// // //                 height: "40px",
// // //                 width: "auto",
// // //                 transform: "translateY(2px)",
// // //               }}
// // //             />
// // //           </Link>

// // //           {/* Desktop Menu */}
// // //           <ul className="hidden lg:flex lg:gap-6 xl:gap-8 text-base lg:text-lg xl:text-xl">
// // //             {navItems.map((item, idx) => {
// // //               const isActive = location.pathname === item.path;
// // //               return (
// // //                 <li key={idx}>
// // //                   <Link
// // //                     to={item.path}
// // //                     style={{ color: mainColor }}
// // //                     className={`transition-all duration-300 hover:text-purple-500
// // //                                whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
// // //                                hover:scale-105 hover:shadow-md transform ease-out
// // //                                inline-block min-w-fit
// // //                                ${isActive ? "font-bold" : "font-semibold"}`}
// // //                   >
// // //                     {item.text}
// // //                   </Link>
// // //                 </li>
// // //               );
// // //             })}
// // //             {/* Test Link - redirects to student dashboard if logged in, or opens login modal */}
// // //             {/* <li>
// // //               {currentUser ? (
// // //                 <Link
// // //                   style={{ color: mainColor }}
// // //                   className="transition-all duration-300 hover:text-purple-500
// // //                              whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
// // //                              hover:scale-105 hover:shadow-md transform ease-out
// // //                              inline-block min-w-fit font-semibold"
// // //                 >
// // //                   Test
// // //                 </Link>
// // //               ) : (
// // //                 <button
// // //                   onClick={() => setShowAuth(true)}
// // //                   style={{ color: mainColor }}
// // //                   className="transition-all duration-300 hover:text-purple-500
// // //                              whitespace-nowrap px-3 py-2 rounded-md hover:bg-purple-50
// // //                              hover:scale-105 hover:shadow-md transform ease-out
// // //                              inline-block min-w-fit font-semibold"
// // //                 >
// // //                   Test
// // //                 </button>
// // //               )}
// // //             </li> */}
// // //           </ul>

// // //           {/* Desktop Auth Buttons */}
// // //           {currentUser ? (
// // //             <div className="hidden lg:flex items-center gap-4">
// // //               {/* Logout Button */}
// // //               <button
// // //                 onClick={() => {
// // //                   logout();
// // //                   setCurrentUser(null);
// // //                   navigate("/");
// // //                 }}
// // //                 className="h-10 px-6 rounded-full font-semibold text-base
// // //                           transition-all duration-300 flex-shrink-0 flex items-center
// // //                           hover:scale-105 hover:shadow-lg transform ease-out"
// // //                 style={{ backgroundColor: mainColor, color: "#fff" }}
// // //                 onMouseEnter={(e) =>
// // //                   (e.currentTarget.style.backgroundColor = hoverColor)
// // //                 }
// // //                 onMouseLeave={(e) =>
// // //                   (e.currentTarget.style.backgroundColor = mainColor)
// // //                 }
// // //               >
// // //                 Logout
// // //               </button>

// // //               {/* User Avatar */}
// // //               <div className="relative">
// // //                 <div
// // //                   className="w-10 h-10 rounded-full flex items-center justify-center
// // //                            bg-gradient-to-br from-white/20 to-white/5
// // //                            backdrop-blur-md border border-white/30
// // //                            shadow-lg hover:shadow-xl
// // //                            transition-all duration-300 hover:scale-105
// // //                            cursor-pointer"
// // //                   style={{
// // //                     background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
// // //                     borderColor: `${mainColor}30`,
// // //                   }}
// // //                 >
// // //                   <span
// // //                     className="font-bold text-base uppercase"
// // //                     style={{ color: mainColor }}
// // //                   >
// // //                     {currentUser.name?.charAt(0) || ""}
// // //                     {currentUser.lastname?.charAt(0) || ""}
// // //                   </span>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           ) : (
// // //             <div className="hidden lg:flex items-center gap-4">
// // //               {/* Desktop Login Button */}
// // //               {/* <button
// // //                 onClick={() => setShowAuth(true)}
// // //                 className="h-10 px-6 rounded-full font-semibold text-base
// // //                           transition-colors duration-300 flex-shrink-0 flex items-center"
// // //                 style={{ backgroundColor: mainColor, color: "#fff" }}
// // //                 onMouseEnter={(e) =>
// // //                   (e.currentTarget.style.backgroundColor = hoverColor)
// // //                 }
// // //                 onMouseLeave={(e) =>
// // //                   (e.currentTarget.style.backgroundColor = mainColor)
// // //                 }
// // //               >
// // //                 Login
// // //               </button> */}

// // //               {/* Desktop User Icon */}
// // //               <div className="relative">
// // //                 <div
// // //                   className="w-10 h-10 rounded-full flex items-center justify-center
// // //                            bg-gradient-to-br from-white/20 to-white/5
// // //                            backdrop-blur-md border border-white/30
// // //                            shadow-lg hover:shadow-xl
// // //                            transition-all duration-300 hover:scale-105
// // //                            cursor-pointer"
// // //                   style={{
// // //                     background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
// // //                     borderColor: `${mainColor}30`,
// // //                   }}
// // //                   onClick={() => setShowAuth(true)}
// // //                 >
// // //                   <User className="w-5 h-5" style={{ color: mainColor }} />
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           )}

// // //           {/* Mobile Auth Button + Menu Toggle */}
// // //           <div className="lg:hidden flex items-center gap-2">
// // //             {currentUser ? (
// // //               <>
// // //                 {/* Logout Button */}
// // //                 <button
// // //                   onClick={() => {
// // //                     logout();
// // //                     setCurrentUser(null);
// // //                     setIsOpen(false);
// // //                     navigate("/");
// // //                   }}
// // //                   className="h-9 px-4 rounded-full font-semibold text-sm
// // //                              bg-purple-700 text-white
// // //                              transition-colors duration-300 hover:bg-purple-600"
// // //                 >
// // //                   Logout
// // //                 </button>

// // //                 {/* User Avatar */}
// // //                 {/* <div
// // //                   className="w-8 h-8 rounded-full flex items-center justify-center
// // //                              bg-gradient-to-br from-white/20 to-white/5
// // //                              backdrop-blur-md border border-white/30
// // //                              shadow-lg hover:shadow-xl
// // //                              transition-all duration-300 hover:scale-105
// // //                              cursor-pointer"
// // //                   style={{
// // //                     background: `linear-gradient(135deg, ${mainColor}15, ${mainColor}05)`,
// // //                     borderColor: `${mainColor}30`,
// // //                   }}
// // //                 >
// // //                   <span
// // //                     className="font-bold text-sm uppercase"
// // //                     style={{ color: mainColor }}
// // //                   >
// // //                     {currentUser.name?.charAt(0) || ""}
// // //                     {currentUser.lastname?.charAt(0) || ""}
// // //                   </span>
// // //                 </div> */}
// // //               </>
// // //             ) : (
// // //               <button
// // //                 onClick={() => setShowAuth(true)}
// // //                 disabled
// // //                 className="h-9 px-4 rounded-full font-semibold text-sm
// // //                            bg-purple-700 text-white
// // //                            transition-colors duration-300 hover:bg-purple-600"
// // //               >
// // //                 Login
// // //               </button>
// // //             )}

// // //             {/* Menu Toggle */}
// // //             <button
// // //               className="p-1 hover:bg-purple-50 rounded-md transition-colors duration-200"
// // //               onClick={() => setIsOpen(!isOpen)}
// // //             >
// // //               {isOpen ? (
// // //                 <X size={24} color={mainColor} />
// // //               ) : (
// // //                 <Menu size={24} color={mainColor} />
// // //               )}
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Mobile Menu */}
// // //         {isOpen && (
// // //           <div
// // //             className="lg:hidden 
// // //                        mt-4 mx-4 flex flex-col gap-4
// // //                        bg-white rounded-lg p-4
// // //                        shadow-lg border border-gray-100
// // //                        text-base max-h-screen overflow-y-auto"
// // //           >
// // //             {navItems.map((item, idx) => {
// // //               const isActive = location.pathname === item.path;
// // //               return (
// // //                 <Link
// // //                   key={idx}
// // //                   to={item.path}
// // //                   style={{ color: mainColor }}
// // //                   className={`transition-colors duration-300 hover:text-purple-500
// // //                                p-3 rounded-md hover:bg-purple-50
// // //                                border-b border-gray-100 last:border-b-0
// // //                                ${isActive ? "font-bold" : "font-semibold"}`}
// // //                   onClick={() => setIsOpen(false)}
// // //                 >
// // //                   {item.text}
// // //                 </Link>
// // //               );
// // //             })}
// // //             {/* Test Link for Mobile */}
// // //             {/* {currentUser ? (
// // //               <Link
// // //                 style={{ color: mainColor }}
// // //                 className="transition-colors duration-300 hover:text-purple-500
// // //                            p-3 rounded-md hover:bg-purple-50
// // //                            border-b border-gray-100 font-semibold"
// // //                 onClick={() => setIsOpen(false)}
// // //               >
// // //                 Test
// // //               </Link>
// // //             ) : (
// // //               <button
// // //                 onClick={() => {
// // //                   setShowAuth(true);
// // //                   setIsOpen(false);
// // //                 }}
// // //                 style={{ color: mainColor }}
// // //                 className="transition-colors duration-300 hover:text-purple-500
// // //                            p-3 rounded-md hover:bg-purple-50
// // //                            border-b border-gray-100 text-left font-semibold"
// // //               >
// // //                 Test
// // //               </button>
// // //             )} */}
// // //           </div>
// // //         )}
// // //       </nav>

// // //       {/* Auth Modal */}
// // //       {showAuth && (
// // //         <AuthModal
// // //           onClose={() => setShowAuth(false)}
// // //           setCurrentUser={setCurrentUser}
// // //         />
// // //       )}
// // //     </>
// // //   );
// // // };

// // // export default Navbar;
