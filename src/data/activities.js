function buildMediaList(dir, imageCount, videoCount = 0, labelPrefix = 'Highlight') {
  const items = [];
  for (let i = 1; i <= imageCount; i++) {
    items.push({
      type: 'image',
      src: `${dir}/${i}.jpg`,
      alt: `${labelPrefix} photo ${i}`,
    });
  }
  for (let i = 1; i <= videoCount; i++) {
    items.push({
      type: 'video',
      src: `${dir}/${i}.mp4`,
      alt: `${labelPrefix} video ${i}`,
    });
  }
  return items;
}

export const activities = [
  {
    id: 'BMESC',
    title: 'BME Summer Camp',
    location: 'Taipei, Taiwan',
    date: 'Jul. 15th, 2019 - Jul. 26th, 2019',
    media: buildMediaList('images/activities/BMESC', 12, 0, 'BME Summer Camp'),
  },
  {
    id: 'FC',
    title: 'BME & OT Freshman Camp',
    location: 'Taipei, Taiwan',
    date: 'Aug. 25th, 2019 - Aug. 27th, 2019',
    media: buildMediaList('images/activities/FC', 9, 5, 'BME & OT Freshman Camp'),
  },
  {
    id: 'JT',
    title: 'Osaka & Kyoto & Kobe Japan Travel',
    location: 'Osaka & Kyoto & Kobe, Japan',
    date: 'Aug. 28th, 2019 - Sep. 4th, 2019',
    tabs: [
      {
        id: 'osaka',
        label: 'Osaka',
        date: 'Aug. 28th, 2019 - Aug. 31st, 2019',
        media: buildMediaList('images/activities/JT/osaka', 39, 4, 'Osaka'),
      },
      {
        id: 'kyoto',
        label: 'Kyoto',
        date: 'Aug. 31st, 2019 - Sept. 3rd, 2019',
        media: buildMediaList('images/activities/JT/kyoto', 41, 4, 'Kyoto'),
      },
      {
        id: 'kobe',
        label: 'Kobe',
        date: 'Sept. 3rd, 2019 - Sept. 4th, 2019',
        media: buildMediaList('images/activities/JT/kobe', 14, 1, 'Kobe'),
      },
    ],
  },
  {
    id: 'NFRC',
    title: 'National Field Robot Competition',
    location: 'Taichung, Taiwan',
    date: 'Oct. 17th, 2019',
    media: buildMediaList('images/activities/NFRC', 11, 5, 'National Field Robot Competition'),
  },
  {
    id: 'TRSS',
    title: 'Taoyuan ROS Summer School',
    location: 'Taoyuan, Taiwan',
    date: 'Aug. 24th, 2020 - Aug. 28th, 2020',
    media: buildMediaList('images/activities/TRSS', 6, 2, 'Taoyuan ROS Summer School'),
  },
  {
    id: 'CYLS',
    title: 'CYLS',
    location: 'NTU',
    date: 'Feb. 2020 - Feb. 2022',
    tabs: [
      {
        id: 'first',
        label: 'First Service Team',
        date: 'Jul. 18th, 2020 - Jul. 26th, 2020',
        media: buildMediaList('images/activities/CYLS/F', 21, 0, 'CYLS First Service Team'),
      },
      {
        id: 'second',
        label: 'Second Service Team',
        date: 'Jan. 24th, 2021 - Jan. 31st, 2021',
        media: buildMediaList('images/activities/CYLS/T', 5, 0, 'CYLS Second Service Team'),
      },
      {
        id: 'last',
        label: 'Last Service Team',
        date: 'Jan. 23th, 2022 - Jan. 30th, 2022',
        media: buildMediaList('images/activities/CYLS/L', 18, 1, 'CYLS Last Service Team'),
      },
    ],
  },
  {
    id: 'Aiseed',
    title: 'Robotics AI Engineer in Aiseed Inc.',
    location: 'Taipei, Taiwan',
    date: 'Oct. 5th, 2021 - Aug. 15th, 2022',
    media: buildMediaList('images/activities/Aiseed', 3, 0, 'Aiseed Inc.'),
  },
];

export function countActivityMedia(activity) {
  const items = activity.tabs
    ? activity.tabs.flatMap((t) => t.media)
    : activity.media ?? [];
  return {
    photos: items.filter((m) => m.type === 'image').length,
    videos: items.filter((m) => m.type === 'video').length,
    total: items.length,
  };
}
