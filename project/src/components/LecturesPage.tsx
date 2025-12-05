import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, PlayCircle, FileText } from 'lucide-react';
import { supabase, Course, Lecture } from '../lib/supabase';

interface LecturesPageProps {
  course: Course;
  onBack: () => void;
}

export default function LecturesPage({ course, onBack }: LecturesPageProps) {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);

  useEffect(() => {
    loadLectures();
  }, [course.id]);

  const loadLectures = async () => {
    try {
      const { data, error } = await supabase
        .from('lectures')
        .select('*')
        .eq('course_id', course.id)
        .order('lecture_number');

      if (error) throw error;
      setLectures(data || []);
    } catch (err) {
      console.error('Error loading lectures:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100">
      <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div></div>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-xl">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">{course.name}</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-cyan-600 transition-colors duration-200 mb-6 px-4 py-2 rounded-lg hover:bg-white/50 font-medium"
        >
          <ArrowRight className="w-5 h-5" />
          <span>العودة للمواد</span>
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-2xl">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{course.name}</h1>
              <p className="text-gray-600">{course.description}</p>
              <div className="mt-4 inline-flex items-center gap-2 bg-cyan-50 px-4 py-2 rounded-xl">
                <FileText className="w-5 h-5 text-cyan-600" />
                <span className="text-cyan-900 font-semibold">
                  {lectures.length} محاضرة متاحة
                </span>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-cyan-500 border-t-transparent"></div>
          </div>
        ) : lectures.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <PlayCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">لا توجد محاضرات متاحة حالياً</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">قائمة المحاضرات</h2>
              {lectures.map((lecture, index) => (
                <button
                  key={lecture.id}
                  onClick={() => setSelectedLecture(lecture)}
                  className={`w-full text-right bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:scale-[1.02] active:scale-[0.98] ${
                    selectedLecture?.id === lecture.id ? 'ring-4 ring-cyan-400' : ''
                  }`}
                >
                  <div className="p-6 flex items-center gap-4">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center font-bold text-xl ${
                      selectedLecture?.id === lecture.id
                        ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
                        : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">
                        {lecture.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <PlayCircle className="w-4 h-4" />
                        <span>المحاضرة رقم {lecture.lecture_number}</span>
                      </div>
                    </div>
                    {selectedLecture?.id === lecture.id && (
                      <div className="flex-shrink-0">
                        <div className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse"></div>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="lg:sticky lg:top-24 h-fit">
              {selectedLecture ? (
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-6 text-white">
                    <div className="flex items-center gap-3 mb-3">
                      <PlayCircle className="w-8 h-8" />
                      <span className="text-lg font-semibold">
                        المحاضرة {selectedLecture.lecture_number}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold">{selectedLecture.title}</h2>
                  </div>
                  <div className="p-6">
                    <div className="bg-gray-50 rounded-xl p-6 mb-6">
                      <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-cyan-600" />
                        محتوى المحاضرة
                      </h3>
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {selectedLecture.content}
                      </p>
                    </div>

                    <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
                      <h3 className="font-bold text-gray-800 mb-2">معلومات المحاضرة</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between">
                          <span className="font-semibold">رقم المحاضرة:</span>
                          <span>{selectedLecture.lecture_number}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold">المادة:</span>
                          <span>{course.name}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                  <PlayCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">اختر محاضرة لعرض محتواها</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
