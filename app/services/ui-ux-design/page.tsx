'use client';

import React from 'react';

import EditorialServiceTemplate from '../editorial/EditorialServiceTemplate';
import { editorialConfigs } from '../editorial/serviceEditorialConfigs';

export default function UiUxDesignPage() {
  return <EditorialServiceTemplate config={editorialConfigs['ui-ux-design']} />;
}
