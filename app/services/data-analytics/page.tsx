'use client';

import React from 'react';

import EditorialServiceTemplate from '../editorial/EditorialServiceTemplate';
import { editorialConfigs } from '../editorial/serviceEditorialConfigs';

export default function DataAnalyticsPage() {
  return <EditorialServiceTemplate config={editorialConfigs['data-analytics']} />;
}
