export type PhotoAsset = {
  /** File stem in public/photos, served as <name>-<width>.webp. */
  name: string;
  width: number;
  height: number;
  alt: string;
};

const spotlight = (name: string, alt: string): PhotoAsset => ({ name, width: 2000, height: 1165, alt });
const nlds = (name: string, alt: string, height = 746): PhotoAsset => ({
  name: `nlds-${name}`,
  width: 1280,
  height,
  alt,
});

/** Hand-picked NLDS 2026 photographs, given the most prominent placements. */
export const spotlightPhotos = {
  greenJerseyDance: spotlight("green-jersey-dance", "Delegates in green and cream jerseys dancing together at NLDS 2026"),
  mcTeamPortrait: spotlight("mc-team-portrait", "Four members of the national team posing together in jerseys and varsity jackets"),
  rajarataLineDance: spotlight("rajarata-line-dance", "A line of members in light blue shirts dancing in front of the stage"),
  threeFriends: spotlight("three-friends", "Three members standing arm in arm in the conference hall"),
  imTrioLaptop: spotlight("im-trio-laptop", "Three members laughing together around a laptop"),
  speakerProfile: spotlight("speaker-profile", "A facilitator speaking into a microphone beside an expectations wall"),
  showcaserShirt: spotlight("showcaser-shirt", "Black and white photo of a member whose shirt reads showcaser, like a normal person but cooler"),
  akeshSpeaking: spotlight("akesh-speaking", "A member in a white shirt speaking into a microphone"),
  dinukaSession: spotlight("dinuka-mcp-session", "The national president leading a session in front of a projected slide"),
  micConversation: spotlight("mic-conversation", "Two delegates in conversation on the session floor, one holding a microphone"),
  outdoorLaughter: spotlight("outdoor-laughter", "Members sharing a laugh outdoors between sessions"),
  delegateBraids: spotlight("delegate-braids", "An international delegate with braided hair dancing among Sri Lankan members"),
  wayambaLegacy: spotlight("wayamba-legacy", "Black and white photo of members from Wayamba University watching a film, their shirts reading Legacy"),
} satisfies Record<string, PhotoAsset>;

const feature = (name: string, alt: string): PhotoAsset => ({ name, width: 2000, height: 1162, alt });

/** Photos chosen for specific programmes and the big feature placements. */
export const featurePhotos = {
  ogteFacilitator: feature("ogte-facilitator", "A facilitator in a green jersey leading a session in front of a projected slide"),
  ogvGreenTeam: feature("ogv-green-team", "Members in green striped jerseys dancing and laughing on stage"),
  igvSilverJacket: feature("igv-silver-jacket", "A host in a silver jacket and hat pointing at the crowd"),
  ogtaFloorChat: feature("ogta-floor-chat", "An international delegate and a Sri Lankan member talking on the session floor"),
  sessionFloor: feature("session-floor", "A facilitator addressing delegates seated across the hall floor"),
} satisfies Record<string, PhotoAsset>;

/** Wider NLDS 2026 album, used for the photo wall and supporting images. */
export const albumPhotos = {
  biggestFear: nlds("biggest-fear-session", "A speaker asking the room about their biggest fear for the future"),
  cheer: nlds("cheer", "A team cheering on stage beneath a screen asking do we have NSBM"),
  courtyardCrowd: nlds("courtyard-crowd", "Delegates streaming through the hotel courtyard"),
  courtyardLaugh: nlds("courtyard-laugh", "Delegates laughing as they walk through the courtyard", 658),
  courtyardWalk: nlds("courtyard-walk", "Members walking under the courtyard trees", 619),
  danceSmile: nlds("dance-smile", "A delegate smiling mid-dance"),
  dareToDream: nlds("dare-to-dream", "The back of a shirt reading dare to dream, dare to imagine"),
  delegateFilming: nlds("delegate-filming", "An international delegate filming the session on her phone"),
  greenDance: nlds("green-dance", "Members in striped jerseys dancing in front of the screen"),
  greenJerseys: nlds("green-jerseys", "A crowd of members in green striped jerseys dancing"),
  greenTeam: nlds("green-team", "A team in green shirts posing together"),
  handsUp: nlds("hands-up", "Delegates with their hands in the air during an energiser"),
  igniteShirt: nlds("ignite-shirt", "A shirt reading ignite the leader within"),
  maroonTeam: nlds("maroon-team", "A team in maroon shirts posing together"),
  outdoorChat: nlds("outdoor-chat", "Members chatting outside the hall"),
  phoneHuddle: nlds("phone-huddle", "Three delegates huddled over a phone"),
  purpleLight: nlds("purple-light-crowd", "The crowd in purple stage light"),
  redCrowd: nlds("red-crowd", "Delegates in red seated on the floor"),
  redShirtSmile: nlds("red-shirt-smile", "A delegate in a red shirt smiling at the camera", 767),
  selfieCrowd: nlds("selfie-crowd", "A delegate taking a selfie with the whole room behind him"),
  silverJacket: nlds("silver-jacket", "A performer in a silver jacket pointing at the crowd"),
  smilingTrio: nlds("smiling-trio", "Three delegates smiling on the session floor"),
  stageDance: nlds("stage-dance", "A team dancing on stage"),
  stickyNotes: nlds("sticky-notes", "Delegates sticking notes on the expectations wall"),
  teamPose: nlds("team-pose", "A group of members posing in jerseys and varsity jackets"),
  threeDelegates: nlds("three-delegates", "Three delegates walking in the courtyard"),
  threeFriendsRed: nlds("three-friends-red", "Three friends in red leaning in for a photo"),
  twoFriends: nlds("two-friends", "Two friends in maroon shirts laughing"),
  vietnamSpeaking: nlds("vietnam-delegate-speaking", "A delegate from AIESEC in Vietnam speaking to the room"),
  vietnamDance: nlds("vietnam-delegates-dance", "Delegates from AIESEC in Vietnam dancing with Sri Lankan members"),
  walkingHall: nlds("walking-hall", "Members walking through the hall"),
  walkingTogether: nlds("walking-together", "Members walking together between sessions"),
  whiteShirtDance: nlds("white-shirt-dance", "Delegates in white shirts dancing in a line"),
} satisfies Record<string, PhotoAsset>;

const world = (name: string, alt: string): PhotoAsset => ({ name, width: 1280, height: 854, alt });

/** Asia Pacific Summit 2023 and NatCon 2023, hosted in Sri Lanka (AIESEC in Sri Lanka on Flickr). */
export const worldPhotos = {
  natconDance: world("natcon-dance", "Members in purple shirts dancing at the national conference"),
} satisfies Record<string, PhotoAsset>;

const lk = (name: string, height: number, alt: string): PhotoAsset => ({ name: `lk-${name}`, width: 1280, height, alt });

/** International exchange participants in Sri Lanka, from arrival to their first day at work. */
export const islandPhotos = {
  arrivals: lk("arrivals", 1707, "A member welcoming an exchange participant under the arrivals sign at the airport"),
  beach: lk("beach", 960, "An exchange participant and a member taking a selfie on a Sri Lankan beach"),
  gardenSelfie: lk("garden-selfie", 960, "A member and an exchange participant taking a selfie in front of a green wall"),
  schoolVisit: lk("school-visit", 960, "Exchange participants with students and teachers at a school in Sri Lanka"),
  gateGroup: lk("gate-group", 960, "Members and exchange participants taking a group selfie at a gate"),
  bus: lk("bus", 1707, "A member and an exchange participant on a bus ride together"),
  firstDay: lk("first-day", 992, "Exchange participants and members smiling on their first day at work at Pahan Piyasa"),
  firstDayKoggala: lk("first-day-koggala", 1424, "An exchange participant with his hosts on his first day at work in Koggala"),
  prepSeminar: lk("prep-seminar", 896, "Exchange participants and members together at an incoming preparation seminar"),
} satisfies Record<string, PhotoAsset>;

const ic = (name: string, alt: string): PhotoAsset => ({ name: `ic-${name}`, width: 1280, height: 853, alt });

/** AIESEC International Congress 2025, hosted by Sri Lanka. Photos by AIESEC International on Flickr. */
export const congressPhotos = {
  friends: ic("friends", "Four delegates from around the world laughing together at the International Congress in Sri Lanka"),
  dinner: ic("dinner", "Delegates sharing a Sri Lankan dinner around a table"),
  laugh: ic("laugh", "An international delegate laughing with friends on the conference floor"),
  selfie: ic("selfie", "Two delegates in yellow shirts taking a selfie together"),
  cheer: ic("cheer", "A crowd of delegates cheering and laughing during a session"),
  welcomeWalk: ic("welcome-walk", "A Sri Lankan host in a suit walking with international delegates into the congress"),
  maskDance: ic("mask-dance", "A traditional Sri Lankan mask dancer performing at Sri Lankan Night"),
  sarongPair: ic("sarong-pair", "Two international delegates in Sri Lankan sarongs smiling at Sri Lankan Night"),
  batikTrio: ic("batik-trio", "Three delegates, one in a Sri Lankan batik shirt, at Sri Lankan Night"),
  nightDance: ic("night-dance", "International delegates dancing on the lawn at Sri Lankan Night"),
  maskYellow: ic("mask-yellow", "A Sri Lankan mask dancer in yellow and red performing for delegates at night"),
  dancersBw: ic("dancers-bw", "Black and white photo of two traditional Sri Lankan dancers in masks"),
  clapping: ic("clapping", "Delegates from different countries clapping together in the hall"),
  everyone: ic("everyone", "Every delegate of the International Congress 2025 together in one group photo"),
  hug: { name: "ic-hug", width: 640, height: 960, alt: "Two delegates hugging and smiling at the International Congress in Sri Lanka" },
  game: ic("game", "Delegates from different countries leaning in over a table game"),
} satisfies Record<string, PhotoAsset>;

/** A hosting day in Sri Lanka from the members' own phones: sarongs, sweets, boat rides and waterfalls. Used only as background fill. */
const host = (name: string, alt: string, tall = false): PhotoAsset => ({ name: `host-${name}`, width: 640, height: tall ? 853 : 480, alt });
export const hostPhotos = {
  garden: host("garden", "Sri Lankan members and international interns standing together in a leafy garden"),
  selfie: host("selfie", "A member taking a selfie with a group of interns"),
  boat: host("boat", "An intern sitting with a Sri Lankan family on a boat by a lake"),
  sarongTrio: host("sarong-trio", "Three interns in Sri Lankan sarongs", true),
  lineup: host("lineup", "A group of interns and members lined up, several wearing sarongs"),
  trio: host("trio", "Two members and an intern smiling for a selfie"),
  sweets: host("sweets", "A plate of Sri Lankan sweets: kokis, kavum and aasmi", true),
  waterfall: host("waterfall", "Interns and members visiting a waterfall", true),
} satisfies Record<string, PhotoAsset>;
