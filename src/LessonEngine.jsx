import { useState, useEffect, useCallback, useRef } from 'react';
import Editor from '@monaco-editor/react';
import TutorPanel from './TutorPanel';
import { useParams, useNavigate } from 'react-router-dom';
import { ClientBox } from 'clientbox';
import './App.css';
import { useProgress } from './AuthContext';

// Helper: get the next uncompleted lesson for a given language
const getNextLessonId = (lessonsData, startedId, language) => {
  const keys = Object.keys(lessonsData).filter(k => lessonsData[k].language === language);
  for (const k of keys) {
    if (k === startedId) continue;
    if (!lessonsData[k].id.includes('-home')) return k;
  }
  return null;
};

export default function LessonEngine({ lessonsData }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userProgress, updateProgress } = useProgress();
  const lesson = lessonsData[id];

  const [code, setCode] = useState("");
  const [output, setOutput] = useState("Awaiting execution...");
  const [isRunning, setIsRunning] = useState(false);
  const [htmlPreview, setHtmlPreview] = useState("");
  const [showCompletion, setShowCompletion] = useState(false);
  const editorRef = useRef(null);
  const [box, setBox] = useState(null);

  useEffect(() => {
    setBox(new ClientBox());
  }, []);

  // Style for progress line
  const progressStyle = {
    margin: '1rem 0',
    padding: '0.5rem 0',
    borderBottom: '1px solid var(--border)',
    borderTop: '1px solid var(--border)'
  };

  // Progress tracking
  const [xp, setXp] = useState(() => {
    try { return parseInt(localStorage.getItem('devops_xp') || '0'); } catch { return 0; }
  });
  const [lessonsCompleted, setLessonsCompleted] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('devops_lessons') || '[]')); } catch { return new Set(); }
  });

  // Check if this lesson is already completed (user-specific progress)
  const isLessonCompleted = userProgress[id] === true;

  // Mark lesson completed (user-specific progress)
  const markLessonCompleted = useCallback(() => {
    setLessonsCompleted(prev => {
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem('devops_lessons', JSON.stringify(Array.from(next)));
        localStorage.setItem('devops_lessons_completed', JSON.stringify(Array.from(next)));
      } catch (e) {}
      return next;
    });
    updateProgress(id, true); // Update user-specific progress
    setXp(prev => {
      const nextXp = prev + 50;
      try { localStorage.setItem('devops_xp', nextXp.toString()); } catch (e) {}
      return nextXp;
    });
  }, [id]);

  // Get next lesson
  const nextLessonId = getNextLessonId(lessonsData, id, lesson?.language);

  useEffect(() => {
    if (lesson) {
      setCode(lesson.starterCode);
      setOutput("Awaiting execution...");
      setHtmlPreview("");
      setShowCompletion(false);
    }
  }, [lesson]);

  if (!lesson) return <div style={{ padding: '50px' }}>Lesson not found!</div>;

  // Determine if this is a theoretical lesson
  const isTheoretical =
    lesson.expectedOutput === "Theoretical Lesson" ||
    lesson.language === "linux" ||
    lesson.language === "sql" ||
    lesson.language === "cpp" ||
    lesson.language === "csharp";

  const handleRunCode = async () => {
    if (!box) return;

    setIsRunning(true);
    setOutput("Running...");

    if (isTheoretical) {
      setTimeout(() => {
        setOutput("📚 This is a theoretical concept.\n\nIn a full production environment, this lesson would explain the concepts of " + lesson.title + " in detail. For now, please review the explanation on the left.");
        setIsRunning(false);
      }, 1000);
      return;
    }

    // Handle HTML & CSS
    if (lesson.language === "html" || lesson.language === "css") {
      setTimeout(() => {
        setHtmlPreview(code);
        if (code.trim().length > 10) {
          setOutput("✅ Code rendered! Check the Live Preview tab below.");
          // Award XP for completing HTML/CSS
          markLessonCompleted();
        } else {
          setOutput("❌ Please write some valid HTML or CSS code.");
        }
        setIsRunning(false);
      }, 500);
      return;
    }

    // Handle code execution (Python, JS, Java)
    try {
      let boxLang = lesson.language;
      let fileName = "main.py";

      if (boxLang === "javascript") {
        boxLang = "node";
        fileName = "main.js";
      } else if (boxLang === "java") {
        fileName = "Main.java";
      }

      const result = await box.run(boxLang, {
        files: { [`/${fileName}`]: code },
        entryPoint: `/${fileName}`,
      });

      const stdout = result.stdout || result.stderr || "Error executing code.";
      setOutput(stdout);

      // Check if output matches expected
      if (stdout.trim() === lesson.expectedOutput.trim()) {
        setOutput(stdout + "\n✅ Perfect! You got it right.");
        // Award XP for correct execution
        markLessonCompleted();
      } else {
        setOutput(stdout + "\n❌ Try again. Expected: " + lesson.expectedOutput);
      }
    } catch (error) {
      setOutput("Execution Error: " + error.message);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'var(--font-sans)' }}>
      {/* 1. LEFT PANEL: Instructions + Progress */}
      <div style={{ width: '32%', padding: '2rem', backgroundColor: 'var(--bg-card)', borderRight: '1px solid var(--border)', overflowY: 'auto' }}>
        {isLessonCompleted && !isRunning ? (
          <button
            onClick={() => navigate(`/course/${lesson.language}`)}
            style={{ marginBottom: '1rem', padding: '8px 12px', background: '#333', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            ← Back to {lesson.language.toUpperCase()} Sidebar
          </button>
        ) : null}

        <h1 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
          {lesson.title}
        </h1>

        {/* Progress line under title */}
        {lesson.language && (
          <div style={progressStyle}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>{lesson.language.toUpperCase()} Tutorial</span>
            <span style={{ marginLeft: '1rem', color: 'var(--accent)', fontSize: '0.875rem' }}>{xp} XP</span>
          </div>
        )}

        <p style={{ fontSize: '0.875rem', lineHeight: '1.5', color: 'var(--text-main)', whiteSpace: 'pre-wrap' }}>
          {lesson.explanation}
        </p>

        {/* Completion badge if all lessons done */}
        {showCompletion && (
          <div style={{
            marginTop: '1rem', padding: '1rem',
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid var(--success)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', color: 'var(--success)' }}>&nbsp;</div>
            <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)', margin: '0.5rem 0' }}>
              Lesson Complete!
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              You've earned 50 XP and can now move to the next lesson.
            </div>
          </div>
        )}
      </div>

      {/* 2. MIDDLE PANEL: Editor + Console/Preview */}
      <div style={{ width: '46%', display: 'flex', flexDirection: 'column', padding: '1.5rem', backgroundColor: 'var(--bg-card)' }}>
        {/* Monaco Editor */}
        <div style={{ flex: 1, borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)' }}>
          <Editor
            height="100%"
            language={lesson.language === "linux" || lesson.language === "sql" ? "shell" : lesson.language}
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value)}
            options={{ minimap: { enabled: false }, fontSize: 14, wordWrap: 'on' }}
          />
        </div>

        {/* Console / Preview Area */}
        {lesson.language === "html" || lesson.language === "css" ? (
          // HTML/CSS Live Preview
          <div style={{ height: '220px', backgroundColor: '#fff', marginTop: '1rem', padding: '1rem', borderRadius: '8px', overflowY: 'auto', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Live Preview:</div>
            <div dangerouslySetInnerHTML={{ __html: htmlPreview }} />
          </div>
        ) : (
          // Standard Console Output
          <div style={{ height: '180px', backgroundColor: 'var(--bg-card)', marginTop: '1rem', padding: '1rem', borderRadius: '8px', overflowY: 'auto', border: '1px solid var(--border)', fontFamily: 'var(--mono)', color: 'var(--text-main)' }}>
            <pre style={{ margin: 0 }}>{output}</pre>
          </div>
        )}

        {/* Run Button */}
        <button
          onClick={handleRunCode}
          disabled={isRunning}
          style={{ marginTop: '1rem', padding: '0.875rem 1.5rem', backgroundColor: isRunning ? 'var(--border)' : 'var(--accent)', color: isRunning ? 'var(--text-muted)' : 'white', fontSize: '0.875rem', fontWeight: 500, border: 'none', borderRadius: '6px', cursor: isRunning ? 'not-allowed' : 'pointer', width: '100%' }}
        >
          {isRunning ? "Running..." : "Run Code"}
        </button>
      </div>

      {/* 3. RIGHT PANEL: AI Tutor */}
      <TutorPanel lesson={lesson} />
    </div>
  );
}
