'use client';

import React from 'react';

import EditorialServiceTemplate from '../editorial/EditorialServiceTemplate';
import { editorialConfigs } from '../editorial/serviceEditorialConfigs';

export default function CloudDevopsPage() {
  return <EditorialServiceTemplate config={editorialConfigs['cloud-devops']} />;
}
