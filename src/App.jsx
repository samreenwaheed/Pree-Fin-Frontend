export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bgapp font-sans">
      <div className="p-8 bg-surface border border-border rounded-default shadow-md max-w-sm text-center">
        <h1 className="text-2xl font-bold text-primary mb-2">
          Figma Colors Loaded!
        </h1>
        <p className="text-textmain mb-4">
          this is the text that shows main text background color
        </p>
        <button className="bg-accent text-white px-4 py-2 rounded-default font-medium hover:opacity-90 transition">
          Accent Button
        </button>
      </div>
    </div>
  )
}