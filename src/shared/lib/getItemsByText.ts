/** Case-insensitive search by the text that `getText` returns for an item. */
export const getItemsByText = <TItem>(
  items: TItem[],
  searchText: string,
  getText: (item: TItem) => string | undefined,
) => {
  const normalizedText = searchText.toUpperCase();

  return items.filter((item) =>
    (getText(item) ?? '').toUpperCase().includes(normalizedText),
  );
};
