import { BarContainer, BarFill } from "./style";
export function ProgressBar({ currentPage, totalPages }) {
  const percentage = ((currentPage + 1) / totalPages) * 100;

  return (
    <BarContainer>
      <BarFill style={{ width: `${percentage}%` }} />
    </BarContainer>
  );
}
