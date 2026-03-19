/*function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-300 to-green-700 flex items-center justify-center">
      <h1 className="text-5xl font-bold">Kessu Bhattarai</h1>
    </div>
  )
}
export default App;
*/
import { useState, useEffect } from "react";

export default function App() {
  const line1 = "I'm";
  const line2 = "Kessu Bhattarai";
  const line3 = "Software Engineer";

  const fullText = line1 + "\n" + line2 + "\n" + line3;

  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // typing
        if (index < fullText.length) {
          setIndex(index + 1);
        } else {
          setIsDeleting(true); // start deleting
        }
      } else {
        // deleting
        if (index > 0) {
          setIndex(index - 1);
        } else {
          setIsDeleting(false); // restart typing
        }
      }
    }, isDeleting ? 50 : 100); // faster delete

    return () => clearTimeout(timeout);
  }, [index, isDeleting]);

  const currentText = fullText.slice(0, index).split("\n");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r green-300 to-green-500 text-center space-y-4">
      
      <h1 className="text-3xl text-bold">
        {currentText[0] || ""}
      </h1>

      <h1 className="text-5xl font-bold">
        {currentText[1] || ""}
      </h1>

      <h1 className="text-2xl text-bold">
        {currentText[2] || ""}
        <span className="animate-pulse">|</span>
      </h1>

    </div>
  );
}