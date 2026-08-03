import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "../features/theme/themeSlice";

export default function ThemeSwitcher() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.theme);  

  return (
    <select
      value={theme}
      onChange={(e) => dispatch(setTheme(e.target.value))}
      className="dark:bg-black dark:border rounded-2xl px-2 border font-sans"
    >
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="system">System</option>
    </select>
  );
}