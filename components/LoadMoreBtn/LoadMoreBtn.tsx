import css from "./LoadMoreBtn.module.css";

interface LoadMoreBtnProps {
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
}

export default function LoadMoreBtn({
  fetchNextPage,
  isFetchingNextPage,
}: LoadMoreBtnProps) {
  return (
    <button
      type="button"
      className={css.button}
      onClick={fetchNextPage}
      disabled={isFetchingNextPage}
    >
      Load More
    </button>
  );
}
