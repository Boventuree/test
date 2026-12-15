export interface ResultPair {
  before: string;
  after: string;
}

export interface ResultCategory {
  name: string;
  slug: string;
  pairs: ResultPair[];
  hidden?: boolean;
}

export const resultCategories: ResultCategory[] = [
  {
    name: 'Tooth Mimic Restoration',
    slug: 'tooth-mimic-restoration',
    pairs: [
      {
        before: 'pair1_before_cropped.jpg',
        after: 'pair1_after_cropped.jpg',
      },
      {
        before: 'pair3_before_cropped.jpg',
        after: 'pair3_after_cropped.jpg',
      },
      {
        before: 'pair5_before_cropped.jpg',
        after: 'pair5_after_cropped.jpg',
      },
      {
        before: 'pair6_before_cropped.jpg',
        after: 'pair6_after_cropped.jpg',
      },
    ],
  },
  {
    name: 'Removable Replacement',
    slug: 'removable-replacement',
    pairs: [
      {
        before: 'pair7_before_cropped.jpg',
        after: 'pair7_after_cropped.jpg',
      },
    ],
  },
  {
    name: 'Crowns and Bridges',
    slug: 'crowns-and-bridges',
    pairs: [
      {
        before: 'pair8_before_cropped.jpg',
        after: 'pair8_after_cropped.jpg',
      },
      {
        before: 'pair9_before_cropped.jpg',
        after: 'pair9_after_cropped.jpg',
      },
      {
        before: 'pair10_before_cropped.jpg',
        after: 'pair10_after_cropped.jpg',
      },
    ],
  },
];
