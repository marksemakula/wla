import electionsCover from '../assets/video-womens-perspectives-elections.webp'

/** Add a video by copying its YouTube identifier, the part after "v=" in its address, and saving its
    cover from https://i.ytimg.com/vi/IDENTIFIER/maxresdefault.jpg into src/assets. */
export const VIDEOS = [
  { id: 'juqj2Od1UO8', cover: electionsCover, title: 'I fear being caught up in the violence at polling stations when voting, says woman in Uganda' },
] as const
