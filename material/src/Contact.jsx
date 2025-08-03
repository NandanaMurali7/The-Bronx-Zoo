import * as React from 'react';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import { green, red } from '@mui/material/colors';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import './Contact.css';

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: 'rotate(0deg)',
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: 'rotate(180deg)',
      },
    },
  ],
}));

export default function RecipeReviewCard() {
  return (
    <div className="container">
      <div className='cards-new'>
      <Card sx={{ maxWidth: 500 ,maxHeight:250}}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: green[800] }} aria-label="recipe">
            B
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title="THE BRONX ZOO"
      />
      <CardMedia
        component="img"
        height="194"
        image="https://cdn.pixabay.com/photo/2023/10/18/22/46/deer-8325201_640.png"
        alt="zoo"
      />
    </Card>
      </div>
      <div className='inform'>
        <h3>DETAILS</h3>
        <p>The Bronx Zoo, located in the Bronx, New York City, is one of the largest and most renowned zoos in the world. Spanning 265 acres, it is home to over 6,000 animals from more than 700 species. Operated by the Wildlife Conservation Society (WCS), the zoo is dedicated to wildlife conservation and the protection of global habitats. It features immersive exhibits such as the Congo Gorilla Forest, Tiger Mountain, and JungleWorld, allowing visitors to experience diverse ecosystems. The zoo also offers educational programs, including summer camps and animal encounters, while working towards sustainability and environmental stewardship. The Bronx Zoo plays a vital role in educating the public about wildlife and conservation.</p>
      </div>
    
    </div>
  );
}