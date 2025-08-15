export function SearchParamInYoutube(url) {
  try {
    if (!url) return null; // если пусто — сразу null

    const videoUrl = new URL(url);
    const paramUrl = videoUrl.searchParams.get('v');

    return paramUrl || null; // если параметра нет — null
  } catch (error) {
    console.error('Некорректная ссылка для трейлера:', url, error);
    return null;
  }
}
