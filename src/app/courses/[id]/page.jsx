'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { FaArrowLeft, FaGraduationCap, FaClock, FaUser, FaTag } from 'react-icons/fa';

export default function CourseDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchCourse();
    }
  }, [params.id]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/courses/${params.id}`);
      if (response.data.success) {
        setCourse(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-600">Loading course...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h1>
        <Link href="/courses" className="text-blue-600 hover:underline">
          ← Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition"
      >
        <FaArrowLeft />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Section */}
        <div>
          {course.imageUrl ? (
            <img
              src={course.imageUrl}
              alt={course.title}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          ) : (
            <div className="w-full h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg shadow-lg flex items-center justify-center">
              <FaGraduationCap className="text-8xl text-white opacity-50" />
            </div>
          )}
        </div>

        {/* Details Section */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 text-gray-600">
              <FaTag />
              <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full">
                {course.category}
              </span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FaClock />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FaUser />
              <span>{course.instructor}</span>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-3xl font-bold text-blue-600 mb-2">${course.price}</p>
            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
              {course.level}
            </span>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h2 className="text-xl font-semibold mb-3">About This Course</h2>
            <p className="text-gray-700 whitespace-pre-line">{course.fullDescription}</p>
          </div>

          <div className="space-y-4">
            <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
              Enroll Now
            </button>
            <button className="w-full py-3 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


