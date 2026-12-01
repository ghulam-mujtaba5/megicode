'use client';

import React from 'react';

import EditorialServiceTemplate from '../editorial/EditorialServiceTemplate';
import { editorialConfigs } from '../editorial/serviceEditorialConfigs';

export default function MobileAppDevelopmentPage() {
  return <EditorialServiceTemplate config={editorialConfigs['mobile-app-development']} />;
}
