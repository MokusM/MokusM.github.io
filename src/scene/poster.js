// K1 at 48 px wide (450 bytes), stretched over the stage while the real frames load:
// the scene opens as a soft blur of the desk, not as a black screen.
//   ffmpeg -i public/frames/960/k1.webp -vf scale=48:-1:flags=area -c:v libwebp -quality 45 k1-poster.webp
export const POSTER =
  'data:image/webp;base64,UklGRroBAABXRUJQVlA4IK4BAADwCACdASowABsAPt1eqU6opSOiKqoBEBuJaACpI2YrS5IJQlqw3SylNP1tDl0ChI5YGvDkQs8kEDViIEJ5blke99uXgX0e3LBt9iR1iJmcAAD+7Oc4RhFb9883JZG5+oEkJVx3PknJ2wR3rINZnUOZ6thddZF1OV0/SmDYML/3rPzCv4DR23Q16ogDaucs+9mbpZmgxkDkmUCWt4oYF3AiyI9aLbKeo2mNQB4SgJqDWw8MWayE8zUPIsEN5Hxy8ORpJNqrEi6X+9kKo4I7bVXWScMfXh0OzqsqE66KOCvpZcTCXR51EbMZxqVpvNZ8MfDjLTZcMp3pqd70c+QtYIZMUItH4I9eS5PXOzP+jkKMAH28/iTmSVDOP1kfv+GDTTbXtxYDLk27xgWaPTTTsLqzro1wLWKJFfqXZj6pLhcljeYKpYfsTRUmJ/qMNsK6gLbqdzANL/Blj+DivxLvssEn2MVmotFrMzLbSFEUr3/KMlDgQDyZ/aVgxUiEdNLBXnftLf5pHW85lEeZOnxcHxTRY1KLw/TPgOfvOgsU9armVt4rySQ2fDueKbMYKgAA'
