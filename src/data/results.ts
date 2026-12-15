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
    ],
  },
  {
    name: 'Unassigned Results',
    slug: 'unassigned',
    hidden: true,
    pairs: [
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
];
