import { BrowserRouter, Routes, Route } from "react-router-dom";

// Providers
import { AuthProvider } from "./context/Auth.jsx";
import { SocketProvider } from "./context/Socket.jsx";
import { PeerProvider } from "./context/Peer.jsx";
import { ChildrenProvider, useChildrens } from "./context/Childrens.jsx";
// Splash / Welcome
import Welcome from "./pages/Welcome";

// Authentication
import Login from "./pages/Authentication/Login.jsx";
import StudentSignup from "./pages/Authentication/StudentSignup.jsx";
import TutorSignup from "./pages/Authentication/TutorSignup.jsx";
import ChildSignup from "./pages/Authentication/ChildSignup.jsx";
import ValidateEmail from "./pages/Authentication/ValidateEmail.jsx";
import UpdatePassword from "./pages/Authentication/UpdatePassword.jsx";

// Dashboards
import StudentDashboard from "./pages/Student/Stack/StudentDashboard.jsx";
import TutorDashboard from "./pages/Tutor/Stack/TutorDashboard.jsx";
import GuardianDashboard from "./pages/Guardian/Stack/GuardianDashboard.jsx";

// Student Pages
//import StudentDashboard from "./pages/Student/Stack/StudentDashboard.jsx";
import StudentHomeDashboard from "./pages/Student/Tab/StudentHomeDashboard.jsx";
import History from "./pages/Student/Tab/History.jsx";
import Schedule from "./pages/Student/Tab/Schedule.jsx";
import Classes from "./pages/Student/Tab/Classes.jsx";
import TutorProfile from "./pages/Student/Stack/TutorProfile.jsx";
import ProfileScreen from "./pages/Student/Stack/ProfileScreen.jsx";
import PersonalInfo from "./pages/Student/Stack/PersonalInfo.jsx";

// Tutor Pages
import Tutors from "./pages/Student/Tab/Tutors.jsx";
import TutorSchedule from "../src/pages/Tutor/Tab/Schedule.jsx";
import TutorHistory from "../src/pages/Tutor/Tab/History.jsx";
import TutorRequests from "../src/pages/Tutor/Tab/Requests.jsx";
import TutorHomeDashboard from "./pages/Tutor/Tab/HomeDashboard.jsx";

// Guardian Pages
import HomeScreen from "./pages/Guardian/Tab/HomeScreen.jsx";
import ChildTutor from "./pages/Guardian/Tab/Tutor.jsx";
import ChildSchedule from "./pages/Guardian/Tab/Schedule.jsx";
import ChildHistory from "./pages/Guardian/Tab/History.jsx";
import ChildAccounts from "./pages/Guardian/Stack/ChildAccounts.jsx";

// Quran
import Surahs from "./Quran/Surahs";
import Juz from "./Quran/Juz";
import SurahReader from "./Quran/SurahReader.jsx";

// Class
import Class from "./pages/Class/Class.jsx";
import { ImPriceTag } from "react-icons/im";
import TutorFeedBack from "./components/TutorFeedback.jsx";
import StudentReviewModal from "./components/StudentReviewModal.jsx";
const App = () => {
  return (
    <AuthProvider>
      <ChildrenProvider>
        <SocketProvider>
          <PeerProvider>
            <BrowserRouter>
              <Routes>
                {/* Welcome */}
                <Route path="/" element={<Welcome />} />

                {/* Authentication */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup-student" element={<StudentSignup />} />
                <Route path="/signup-tutor" element={<TutorSignup />} />
                <Route path="/signup-child" element={<ChildSignup />} />
                <Route path="/validate-email" element={<ValidateEmail />} />
                <Route path="/update-password" element={<UpdatePassword />} />

                {/* Student Dashboard */}
                <Route
                  path="/student-dashboard"
                  element={<StudentDashboard />}
                />
                <Route
                  path="/student-dashboard/home"
                  element={<StudentHomeDashboard />}
                />
                <Route
                  path="/student-dashboard/history"
                  element={<History />}
                />
                <Route
                  path="/student-dashboard/schedule"
                  element={<Schedule />}
                />
                <Route path="/student-dashboard/tutors" element={<Tutors />} />
                <Route
                  path="/student-dashboard/classes"
                  element={<Classes />}
                />
                <Route
                  path="/student-dashboard/profile"
                  element={<ProfileScreen />}
                />
                <Route
                  path="/student-dashboard/personal-info"
                  element={<PersonalInfo />}
                />
                <Route
                  path="/student-dashboard/tutor/:id"
                  element={<TutorProfile />}
                />

                {/* Guardian Dashboard */}
                <Route
                  path="/Guardian-Dashboard"
                  element={<GuardianDashboard />}
                />
                <Route path="/guardian/add-child" element={<ChildSignup />} />
                <Route path="/guardian/home" element={<HomeScreen />} />
                <Route path="/guardian/children" element={<ChildAccounts />} />
                <Route path="/guardian/history" element={<ChildHistory />} />
                <Route path="/guardian/schedule" element={<ChildSchedule />} />
                <Route path="/guardian/tutors" element={<ChildTutor />} />
                

                {/* Quran */}
                <Route path="/quran/surahs" element={<Surahs />} />
                <Route path="/quran/surah/:id" element={<SurahReader />} />
                <Route path="/quran/juz" element={<Juz />} />

                {/* Live Class */}
                <Route path="/class/:classID" element={<Class />} />

                {/* Tutor Dashboard */}
                <Route
                  path="/Tutor-dashboard/"
                  element={<TutorHomeDashboard />}
                />
                <Route
                  path="/tutor-dashboard/schedule"
                  element={<TutorSchedule />}
                />
                <Route
                  path="/tutor-dashboard/requests"
                  element={<TutorRequests />}
                />
                <Route
                  path="/tutor-dashboard/history"
                  element={<TutorHistory />}
                />

                <Route
                  path="/tutor-dashboard/history"
                  element={<TutorFeedBack />}
                />
                <Route
                  path="/tutor-dashboard/history"
                  element={<TutorHistory  />}
                />
              </Routes>
            </BrowserRouter>
          </PeerProvider>
        </SocketProvider>
      </ChildrenProvider>
    </AuthProvider>
  );
};

export default App;
