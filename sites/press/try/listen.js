// On every page of the sample. The first page of press sends what the reader typed. Only then the rest is loaded.
let turn = 0;
addEventListener('message', async ({ data, origin }) => {
  if (origin !== location.origin || typeof data?.guide !== 'string') return;
  const mine = ++turn;
  let problems;
  try {
    const { draw } = await import('/sample/assets/try/draw.js');
    problems = await draw(data.guide, () => mine === turn);
  } catch (error) {
    console.error(error);
    problems = [[0, 'The preview could not be loaded. Change the text to try again.']];
  }
  // Not to `event.source`: in Safari that is this frame itself.
  if (mine === turn) parent.postMessage({ problems }, origin);
});
