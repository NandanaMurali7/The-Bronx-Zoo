import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import './Content.css';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';


const itemData = [
  {
    img: 'https://images.pexels.com/photos/34231/antler-antler-carrier-fallow-deer-hirsch.jpg?auto=compress&cs=tinysrgb&w=600',
    title: 'deer',
  },
  {
    img: 'https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?cs=srgb&dl=animal-big-fur-247502.jpg&fm=jpg',
    title: 'lion',
  },
  {
    img: 'https://th.bing.com/th/id/OIP.9xkyJ_Sl7KsvzLQcwDyZhAHaE7?rs=1&pid=ImgDetMain',
    title: 'leopard',
  },
  {
    img: 'https://images.pexels.com/photos/198162/pexels-photo-198162.jpeg?cs=srgb&dl=adorable-animal-photography-animals-198162.jpg&fm=jpg',
    title: 'meerkat',
  },
  {
    img: 'https://th.bing.com/th/id/OIP.olq0Zxl2Q0r6I4gMoK-1XQHaEo?rs=1&pid=ImgDetMain',
    title: 'bear',
  },
  {
    img: 'https://th.bing.com/th/id/OIP.G4mkNvGInFyy9InxFYBk0gHaE8?rs=1&pid=ImgDetMain',
    title: 'fox',
  },
  {
    img: 'https://th.bing.com/th/id/R.c22e3cc001b5e3ed75a0e3b033991abd?rik=EinfiKR%2bdo1%2bpQ&riu=http%3a%2f%2fimages1.fanpop.com%2fimages%2fphotos%2f1600000%2fPics-from-the-zoo-animals-1674822-2560-1920.jpg&ehk=PRn0SpEc3Prd%2bMRUTd2PbLTEJPqajjY6Sm1H%2bBGSvZ8%3d&risl=&pid=ImgRaw&r=0',
    title: 'zebra',
  },
  {
    img: 'https://wallup.net/wp-content/uploads/2016/01/202352-animals-macaws-nature-closeup-birds-parrot.jpg',
    title: 'parrot',
  },
  {
    img: 'https://th.bing.com/th/id/OIP.3UpzDg6xwh59YFssfOItKAHaE4?rs=1&pid=ImgDetMain',
    title: 'panda',
  },
  {
    img: 'https://th.bing.com/th/id/OIP.cwzz0YGZ_mJoS6TC4muHogHaE8?rs=1&pid=ImgDetMain',
    title: 'owl',
  },
  {
    img: 'https://th.bing.com/th?id=OIP.N9Vi8PQGh8AoxORBQjizLAHaE7&w=306&h=204&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2',
    title: 'giraffe',
  },
  {
    img: 'https://thumbs.dreamstime.com/b/funny-hippos-image-hippo-s-family-35267421.jpg',
    title: 'hippo',
  },
];

function Content() {
  return (
  <div className='para' >
    <div className='text'>
    <Box sx={{ width: '100%', maxWidth: 500 }}>
    <Typography variant="h3" gutterBottom>
      WILDLIFE
    </Typography>
    <Typography variant="subtitle1" gutterBottom>
         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur
      </Typography>
      <Typography variant="subtitle2" gutterBottom>
         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur
      </Typography>
      <Typography variant="body1" gutterBottom>
         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur,
        neque doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum
        quasi quidem quibusdam.
      </Typography>
      <Typography variant="body2" gutterBottom>
         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur,
        neque doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum
        quasi quidem quibusdam.
      </Typography>
      </Box>
      </div>
      
      <div className='para-img'>
      <ImageList sx={{ width: 500, height: 450 }} cols={3} rowHeight={164}>
      {itemData.map((item) => (
        <ImageListItem key={item.img}>
          <img
            srcSet={`${item.img}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
            src={`${item.img}?w=164&h=164&fit=crop&auto=format`}
            alt={item.title}
            loading="lazy"
          />
        </ImageListItem>
      ))}
    </ImageList>
    </div>
  </div>
  );
}

export default Content
