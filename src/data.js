// All videos on the site. To add a video, add one line to a section:
//   drive('Video name', 'GOOGLE_DRIVE_FILE_ID')   or   link('Video name', 'https://...')
// A thumbnail is used when public/thumbs/<FILE_ID>.jpg exists (see HAS_THUMB below).

const HAS_THUMB = new Set([
  '1Ym0BPqzLt-3Z4-8h4HLY_Fti1kZjPwPg',
  '1hSG0v3EAtz7hNjr7fUt9E7BzR7n-rl2S',
  '1mqat5TVKQoiXF4MnWU2y5VpqjQ_XWUg4',
  '15cgjtxiMpxTX0yzJFvodyMvQ-CqPOmNC',
  '1-PZdORIO3tmJ28hAM1ac5-D0KjAXqbaC', '102hhP6HBftqRMjebqe7ziDoGvqXe3uW9', '11p-GAoAQeZKj47rwUOXRP1uzSstOF3BW',
  '143iQvK_h8DajuEqoRlhxXalyq4t2-6eA', '14_SXBIAHnLWJmqy_kbbmfoCJY7X4egi0', '14dtBGfXqEAOcXKnF1Ey6zseNKK1wZrUh',
  '16arAuReIrMWGYrgg6cZY7FcpWFmk141W', '17q0u8c6WRgQNIoa6WJ0C984LP2MXuxN5', '19BSB3iyppzX8xsrOM6zDje_QAsvQPuCU',
  '1BIjWxqPZtjIJNe0Q0JxeEnNcV3lLGyF5', '1DI4IByz8GGTyfzqEbb-lfQHmHpds4N8B', '1E91iUneAuhp8Xj22c4VGYur42qxr_0g8',
  '1ECitNXUukv2ThcKzbyfbIHE_FbsJFSlh', '1JjQOHJkBfm0U4XAQ4YB2UVyPqUFsA7iG', '1Kv5IAW23of4wEtuw1HIMrukXUFR-KRMl',
  '1NCn0FISgpKQlD-sTNn6EP0S1sJpqLLW8', '1PASRTERBaHyr7wyZrW4TtLOAr08Nn3fP', '1R3pCQfRUBYL6PNjVPFaAeSt1iQcPKQqk',
  '1RkECkkRK20kOA9KCKoGirRtJkULex3jm', '1VQxXP3rmU2o-9qtiDt8uZqyfaPza-YL3', '1Yh5WK77arJ3aRUe1aJxiUIky_Ysci91B',
  '1aYSGWjK-oQ_d0-w6e2jDo3lyV7E_DI9m', '1cJnA041FlCx6S5oBe8fJ_qq9_u6DQJyo', '1gIBWu-7v8jKLYSM2o0gWk6o5JB2O25mA',
  '1j4pJFQvE735A7bgWZa2du4Z7sGOBgP0e', '1kTDY6gU1fJzVHIkUiuPHPidpl8dzov1J', '1lHOZoyGa-cRmQItSuByxQVu_MYdzm5nc',
  '1mRLaUwv_UjxkVVO4NvnfOGVeYxDaeVDf', '1nTgwtcshZ1kenjEIDkDb3Km0TsexhE6Q', '1o884SefyY1IMovKXXmT3kJvSOgusndGg',
  '1o9AKsxm6l1iLPMxE1kvWe4lFDPam_HZC', '1tOuF6YvEM6taJ1VK_FeF7Osi67ynJ73T', '1vb2VGXQrXDUm8OZqLaGrxaIIvqUQcSxa',
  '1wfUJbTuqvho9JmBO6GS-AFXvPc2yp0Sn', '1xCGtpODdAVTFPt1dTiBrcvYyD4t18ag9', '1xmQYK-zwkvAzuwH2EajnxY1xqr7IUhRN',
  '1yNRTT0rjGNfkJ1rd8W5wjlOYmOTjor8C', 'yt_FjV2YIQk9VE', 'yt_S2hqEc6a_IM', 'yt_UqLu_2JQU1E',
  // frames taken from inside the video (their first frame was black)
  '1GFo3EfWXJYG1SjWgQpaKJpLU7uXoMAtV', '1OydhMC7Ow7rwofawUZTy9tLFEWTg2ukt', '1cQQX9k-DxbwTHVPlzR6ze3ka26Baqx5h',
  '1pqADsnGX4M9In0NGFc32ZUxHJmXcJSJh', '1yAgdDHwsl8HsNLDL15JWLjouaw7VYwpR', '14znU7WBLyzVShrtajLALFL8g1yTgkUBM',
  '1ktDq5n-vCjMqdt1z65gJV873jBtV08-0', '1G_eoo3u2arqWJdHZT2n_xWLkmeS8Cuy1', '1fGLJMUGU7-LaVEVxZ6QudFe5nNGSDRbe',
  '1ICt1idOYnt2d0-OhaXi2ParT8_ZCj-kJ', 'ig_Ddg2_q9mZ9a', '1zkXzXttWjqCVPVC5RPoy_SJfmtnwQjUg',
  '1RFwtjdQII8zO-totBpVlhL4xy57mIBx_',
])

// Thumbnails supplied as images other than .jpg
const THUMB_EXT = { '16WjPbIgmiHAJY-39kwgxX77en9_6DJEG': 'webp' }
const thumbFor = (key) => (HAS_THUMB.has(key) || THUMB_EXT[key] ? `thumbs/${key}.${THUMB_EXT[key] || 'jpg'}` : null)

const drive = (title, id) => ({ title, url: `https://drive.google.com/file/d/${id}/view`, thumb: thumbFor(id) })

const link = (title, url) => {
  const yt = url.match(/youtu\.be\/([^?/]+)/)
  const ig = url.match(/instagram\.com\/reel\/([^?/]+)/)
  const key = yt ? 'yt_' + yt[1] : ig ? 'ig_' + ig[1] : ''
  return { title, url, thumb: thumbFor(key) }
}

// The first block on the page
export const featured = { ...drive('Nilo App Promo', '1Ym0BPqzLt-3Z4-8h4HLY_Fti1kZjPwPg'), blurb: 'App promo video for Nilo, an email inbox assistant.' }
// Large blocks shown under the first one, in this order
export const highlights = [
  { ...drive('Quellio SaaS Explainer', '1hSG0v3EAtz7hNjr7fUt9E7BzR7n-rl2S'), blurb: 'SaaS explainer video for Quellio, a customer support tool.' },
  { ...drive('Pennio App Promo', '1mqat5TVKQoiXF4MnWU2y5VpqjQ_XWUg4'), blurb: 'App promo video for Pennio.' },
  { ...drive('SaaS Explainer Animation', '1nTgwtcshZ1kenjEIDkDb3Km0TsexhE6Q'), blurb: 'Animated explainer video for a SaaS product.' },
  { ...drive('Only Haters', '1yAgdDHwsl8HsNLDL15JWLjouaw7VYwpR'), blurb: 'Crypto project promo video.' },
  // HIDDEN (not published yet): { ...drive('Talking Head', '1zkXzXttWjqCVPVC5RPoy_SJfmtnwQjUg'), ongoing: true, blurb: 'Talking head video. Ongoing project, not yet published.' },
  { ...drive('Bybit Promo', '1E91iUneAuhp8Xj22c4VGYur42qxr_0g8'), blurb: 'Promo video for Bybit.' },
  { ...drive('FundedFast', '15cgjtxiMpxTX0yzJFvodyMvQ-CqPOmNC'), blurb: 'Promo video for FundedFast.' },
  { ...drive('IS6FX Marketing Clip', '1gIBWu-7v8jKLYSM2o0gWk6o5JB2O25mA'), blurb: 'Marketing clip for IS6FX.' },
  { ...drive('Tutorial', '1tOuF6YvEM6taJ1VK_FeF7Osi67ynJ73T'), blurb: 'Tutorial video.' },
  // HIDDEN (not published yet): { ...drive('Rebranding Academy Animation', '16WjPbIgmiHAJY-39kwgxX77en9_6DJEG'), ongoing: true, blurb: 'IS6FX rebranding academy animation. Ongoing project, not yet published.' },
  // HIDDEN (not published yet): { ...drive('Rebranding Project Tutorial', '1RFwtjdQII8zO-totBpVlhL4xy57mIBx_'), ongoing: true, blurb: 'IS6FX rebranding tutorial video. Ongoing project, not yet published.' },
]

export const sections = [
  {
    id: 'wayond', title: 'Wayond', videos: [
      drive('Clip 1', '19BSB3iyppzX8xsrOM6zDje_QAsvQPuCU'),
      drive('Clip 2', '1gIBWu-7v8jKLYSM2o0gWk6o5JB2O25mA'),
      drive('Clip 3', '11p-GAoAQeZKj47rwUOXRP1uzSstOF3BW'),
      drive('Tutorial', '1tOuF6YvEM6taJ1VK_FeF7Osi67ynJ73T'),
      drive('Course', '1GFo3EfWXJYG1SjWgQpaKJpLU7uXoMAtV'),
      // HIDDEN (not published yet): { ...drive('Talking Head', '1zkXzXttWjqCVPVC5RPoy_SJfmtnwQjUg'), ongoing: true },
    ],
  },
  {
    id: 'is6fx', title: 'IS6FX', videos: [
      link('Tutorial', 'https://youtu.be/FjV2YIQk9VE'),
      link('Academy', 'https://youtu.be/S2hqEc6a_IM'),
      link('Marketing Clip', 'https://www.instagram.com/reel/Ddg2_q9mZ9a/'),
      // HIDDEN (not published yet): { ...drive('Rebranding Project Tutorial', '1RFwtjdQII8zO-totBpVlhL4xy57mIBx_'), ongoing: true },
      // HIDDEN (not published yet): { ...drive('Rebranding Academy Animation', '16WjPbIgmiHAJY-39kwgxX77en9_6DJEG'), ongoing: true },
    ],
  },
  {
    id: 'fiverr', title: 'Fiverr', videos: [
      link('Marketing', 'https://youtu.be/UqLu_2JQU1E'),
      drive('Crypto Promo', '1j4pJFQvE735A7bgWZa2du4Z7sGOBgP0e'),
      drive('App Promo', '1DI4IByz8GGTyfzqEbb-lfQHmHpds4N8B'),
    ],
  },
  {
    id: 'bybit', title: 'Bybit', videos: [
      drive('Bybit Promo', '1E91iUneAuhp8Xj22c4VGYur42qxr_0g8'),
    ],
  },
  {
    id: 'other', title: 'Other clients', videos: [
      drive('Web3 Project', '1PASRTERBaHyr7wyZrW4TtLOAr08Nn3fP'),
      link('DLT Alert', 'https://youtu.be/UqLu_2JQU1E'), // Drive copy was an unplayable file
      drive('App Promo', '1BIjWxqPZtjIJNe0Q0JxeEnNcV3lLGyF5'),
    ],
  },
  {
    id: 'app', title: 'App promotions', videos: [
      drive('ShankaBoot', '1OydhMC7Ow7rwofawUZTy9tLFEWTg2ukt'),
      drive('Vansa', '102hhP6HBftqRMjebqe7ziDoGvqXe3uW9'),
      drive('EasyDrink', '1cJnA041FlCx6S5oBe8fJ_qq9_u6DQJyo'),
      drive('ReefPulses', '1vb2VGXQrXDUm8OZqLaGrxaIIvqUQcSxa'),
      drive('GridGuess Promo 1', '1kTDY6gU1fJzVHIkUiuPHPidpl8dzov1J'),
      drive('GridGuess Promo 2', '1R3pCQfRUBYL6PNjVPFaAeSt1iQcPKQqk'),
      drive('Sportana', '1o9AKsxm6l1iLPMxE1kvWe4lFDPam_HZC'),
      drive('Social Gym', '1VQxXP3rmU2o-9qtiDt8uZqyfaPza-YL3'),
    ],
  },
  {
    id: 'ai', title: 'AI films', videos: [
      drive('Lucky Short Film', '1cQQX9k-DxbwTHVPlzR6ze3ka26Baqx5h'),
      drive('Dryer Chaos Sheephs', '1xCGtpODdAVTFPt1dTiBrcvYyD4t18ag9'),
      drive('Monday', '1Kv5IAW23of4wEtuw1HIMrukXUFR-KRMl'),
      drive('Operation Sixteen Short Film', '14dtBGfXqEAOcXKnF1Ey6zseNKK1wZrUh'),
      drive('Save Max Auto', '1pqADsnGX4M9In0NGFc32ZUxHJmXcJSJh'),
      drive('Living Things', '1NCn0FISgpKQlD-sTNn6EP0S1sJpqLLW8'),
      drive('Rift Stalker', '143iQvK_h8DajuEqoRlhxXalyq4t2-6eA'),
      drive('Hershley', '1lHOZoyGa-cRmQItSuByxQVu_MYdzm5nc'),
    ],
  },
  {
    id: 'saas', title: 'Website & SaaS promos', videos: [
      featured,
      drive('Alkebulan Nexus', '1RkECkkRK20kOA9KCKoGirRtJkULex3jm'),
      drive('Blume', '14_SXBIAHnLWJmqy_kbbmfoCJY7X4egi0'),
      drive('Blume 2', '1-PZdORIO3tmJ28hAM1ac5-D0KjAXqbaC'),
      drive('Blume 3', '1JjQOHJkBfm0U4XAQ4YB2UVyPqUFsA7iG'),
      drive('Elite Scholarship', '1o884SefyY1IMovKXXmT3kJvSOgusndGg'),
      drive('Onside Training', '1wfUJbTuqvho9JmBO6GS-AFXvPc2yp0Sn'),
      drive('Ovo Energy', '17q0u8c6WRgQNIoa6WJ0C984LP2MXuxN5'),
    ],
  },
  {
    id: 'crypto', title: 'Crypto projects', videos: [
      drive('Sol Sniper 2', '1Yh5WK77arJ3aRUe1aJxiUIky_Ysci91B'),
      drive('Only Haters', '1yAgdDHwsl8HsNLDL15JWLjouaw7VYwpR'),
      drive('INTBNB', '1aYSGWjK-oQ_d0-w6e2jDo3lyV7E_DI9m'),
      drive('Inteliquant', '1ECitNXUukv2ThcKzbyfbIHE_FbsJFSlh'),
      drive('Pinex', '14znU7WBLyzVShrtajLALFL8g1yTgkUBM'),
    ],
  },
  {
    id: 'nft', title: 'NFT projects', videos: [
      drive('Shy Salamandar Society', '1ktDq5n-vCjMqdt1z65gJV873jBtV08-0'),
      drive('Mobster APE', '1yNRTT0rjGNfkJ1rd8W5wjlOYmOTjor8C'),
      drive('Masked Beauties', '1xmQYK-zwkvAzuwH2EajnxY1xqr7IUhRN'),
      drive('World of Sports NFT', '16arAuReIrMWGYrgg6cZY7FcpWFmk141W'),
      drive('Crypto Shark 1', '1mRLaUwv_UjxkVVO4NvnfOGVeYxDaeVDf'),
      drive('Crypto Shark 2', '1G_eoo3u2arqWJdHZT2n_xWLkmeS8Cuy1'),
      drive('Cryptobilia', '1fGLJMUGU7-LaVEVxZ6QudFe5nNGSDRbe'),
    ],
  },
]

// Highlights are copies of videos already in the sections, so they are not counted twice
export const allVideos = sections.flatMap((s) => s.videos)
