import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea'
import './Gallery.css';

function Gallery() {
  return (
    <div className='cards'>
        <div className='card1'>
        <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="200"
          image="https://images.pexels.com/photos/792381/pexels-photo-792381.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="tiger"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Tiger
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Tigers are the largest wild cats, known for their distinctive orange coat with black stripes and they are found across Asia in forests.
          </Typography>
        </CardContent>
      </CardActionArea>
      </Card>
        </div>
        <div className='card2'>
        <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="200"
          image="https://images.pexels.com/photos/47547/squirrel-animal-cute-rodents-47547.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="squirrel"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Squirrel
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Squirrels are small rodents commonly found in forests, urban areas, and gardens, characterized by their bushy tails .
          </Typography>
        </CardContent>
      </CardActionArea>
      </Card>
        </div>

        <div className='card3'>
        <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="200"
          image="https://images.pexels.com/photos/5146801/pexels-photo-5146801.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="zebra"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Zebra
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Zebras are distinctive, herbivorous mammals native to Africa, known for their striking black-and-white striped coat.
          </Typography>
        </CardContent>
      </CardActionArea>
      </Card>
        </div>
        
    </div>
  )
}

export default Gallery
