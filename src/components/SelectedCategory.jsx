import React from 'react'
import DisplayHome from './DisplayHome';
import MenShirts from '../Categories/MenShirts';
import Smartphones from '../Categories/Smartphones';
import HomeDecoration from '../Categories/HomeDecoration';
import Grocery from '../Categories/Grocery';
import Furniture from '../Categories/Furniture';
import Laptops from '../Categories/Laptops';
import { useParams } from 'react-router';


const SelectedCategory = () => {

  const componentMap = {
      'all' : DisplayHome,
      'smartphones' : Smartphones,
      'laptops' : Laptops,
      'fashion' : MenShirts,
      'furniture' : Furniture,
      'groceries' : Grocery,
      'home' : HomeDecoration
  };

  const {id} = useParams();
  const Component = componentMap[id] || DisplayHome; 

  return <Component />;
}

export default SelectedCategory