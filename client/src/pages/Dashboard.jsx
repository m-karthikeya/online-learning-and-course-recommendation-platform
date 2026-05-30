import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [allCourses, setAllCourses] = useState([]);
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const fetchData = async () => {
    try {
      const coursesRes = await axios.get('http://localhost:5000/api/courses');
      setAllCourses(coursesRes.data);

      if (token) {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        
        const recRes = await axios.get('http://localhost:5000/api/recommendations', config);
        setRecommendedCourses(recRes.data);

        const enrolledRes = await axios.get('http://localhost:5000/api/recommendations/enrolled', config);
        setEnrolledCourses(enrolledRes.data.filter(c => c.courseId !== null));
      }
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/'); 
    } else {
      fetchData();
    }
  }, [token, navigate]);

  const handleEnroll = async (courseId) => {
    try {
      await axios.post('http://localhost:5000/api/recommendations/enroll', 
        { courseId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchData(); 
    } catch (err) {
      alert(err.response?.data?.msg || "Error enrolling");
    }
  };

  // INLINE PROGRESS LOGIC
  const handleUpdateProgress = async (courseId, currentProgress) => {
    const nextProgress = Math.min(currentProgress + 25, 100);
    
    try {
      await axios.put('http://localhost:5000/api/recommendations/progress', 
        { courseId, progress: nextProgress },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchData(); 
    } catch (err) {
      console.error("Error updating progress", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const handleDeleteAccount = async () => {
    if (window.confirm("Are you sure you want to permanently delete your account?")) {
      try {
        await axios.delete('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        localStorage.removeItem('token');
        navigate('/'); 
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-6 rounded-lg shadow border border-gray-200">
          <h1 className="text-3xl font-bold text-gray-800">Learner Dashboard</h1>
          <div className="space-x-4 flex items-center">
            <button onClick={handleDeleteAccount} className="text-sm text-gray-500 hover:text-red-600 transition">
              Delete Account
            </button>
            <button onClick={handleLogout} className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded font-medium transition">
              Logout
            </button>
          </div>
        </div>

        {/* MY LEARNING (ENROLLED COURSES) SECTION */}
        {enrolledCourses.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow border-t-4 border-indigo-500">
            <h2 className="text-2xl font-bold mb-6 text-indigo-700">📚 My Learning</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {enrolledCourses.map((enrolled) => (
                <div key={enrolled._id} className="border border-indigo-100 bg-indigo-50 rounded-lg p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold px-2 py-1 bg-indigo-200 text-indigo-800 rounded">Enrolled</span>
                    <h3 className="text-xl font-bold text-gray-900 mt-2">{enrolled.courseId.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{enrolled.courseId.category}</p>
                    
                    {/* Progress Bar UI */}
                    <div className="w-full bg-gray-300 rounded-full h-2.5 mt-4">
                      <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${enrolled.progress}%` }}></div>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-xs text-gray-500 font-medium">{enrolled.progress}% Completed</p>
                    </div>
                  </div>
                  
                  {/* Inline Action Button */}
                  <div className="mt-6 flex justify-end">
                    {enrolled.progress >= 100 ? (
                      <span className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-bold border border-green-300">
                        Course Completed 🎉
                      </span>
                    ) : (
                      <button 
                        onClick={() => handleUpdateProgress(enrolled.courseId._id, enrolled.progress)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-sm text-sm"
                      >
                        Complete Next Module
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* RECOMMENDED COURSES SECTION */}
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h2 className="text-2xl font-bold mb-6 text-green-600">✨ Recommended For You</h2>
          {recommendedCourses.length === 0 ? (
            <p className="text-gray-600 italic">You are enrolled in all your recommended courses!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCourses.map(course => (
                <div key={course._id} className="border border-green-200 bg-green-50 rounded-lg p-6 relative pb-16">
                  <span className="bg-green-200 text-green-800 text-xs font-semibold px-2 py-1 rounded mb-2 inline-block">
                    {course.category} Match
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2">{course.title}</h3>
                  <p className="text-gray-600 mt-2">{course.description}</p>
                  <button 
                    onClick={() => handleEnroll(course._id)}
                    className="absolute bottom-4 left-6 right-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
                  >
                    Enroll Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ALL COURSES SECTION */}
        <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-gray-700">Explore All Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCourses.map(course => (
              <div key={course._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-2 py-1 rounded inline-block">
                  {course.category}
                </span>
                <h3 className="text-lg font-bold text-gray-800 mt-2">{course.title}</h3>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;