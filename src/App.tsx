/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from './pages/Home';
import ImageCompressor from './pages/ImageCompressor';
import JpgToPdf from './pages/JpgToPdf';
import ResumeBuilder from './pages/ResumeBuilder';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="compress-image-online" element={<ImageCompressor />} />
          <Route path="jpg-to-pdf" element={<JpgToPdf />} />
          <Route path="resume-builder-free" element={<ResumeBuilder />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:id" element={<BlogPost />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
