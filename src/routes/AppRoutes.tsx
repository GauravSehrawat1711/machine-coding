import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

import NotFound from '../pages/NotFound';
import Dashboard from '../pages/Dasboard';
import Prouduct from '../pages/Product';
import ProductDetail from '../components/Product/ProuductDetail';
import NestedCheckboxes from '../pages/NestedCheckboxes';
import InfinteScroll from '../pages/InfinteScroll';
import Accordion from '../pages/Accordion';
import { MultiSelectDropDown } from '../pages/MultiSelectDropDown';
import NestedComments from '../pages/NestedComments';
import CarouselImages from '../pages/CarouselImages';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Prouduct />} />
        <Route path="/nested-checkbox" element={<NestedCheckboxes />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/infinite-scroll" element={<InfinteScroll />} />
        <Route path="/accordion" element={<Accordion />} />
        <Route path="/mutliselect-dropdown" element={<MultiSelectDropDown />} />
        <Route path="/nested-comments" element={<NestedComments />} />
        <Route path="/image-carousel" element={<CarouselImages />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
