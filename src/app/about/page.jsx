export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About CourseHub</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            CourseHub is a comprehensive online learning platform designed to help individuals advance their careers
            through high-quality, accessible courses. We believe that education should be available to everyone,
            regardless of their location or background.
          </p>
          <p className="text-gray-700 mb-4">
            Our platform features courses from expert instructors across various fields including web development,
            data science, design, business, and more. Each course is carefully curated to ensure it meets our
            high standards for content quality and instructional design.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            To democratize education by providing affordable, high-quality online courses that empower learners
            to achieve their professional and personal goals.
          </p>
        </div>
      </div>
    </div>
  );
}


