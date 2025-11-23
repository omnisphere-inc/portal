import { NextApiRequest, NextApiResponse } from 'next';

export const config = { api: { externalResolver: true } };
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;
  
  // Example API endpoint for portal
  res.status(200).json({ serviceName: "portal", resourceId: id, status: "UPDATED" })
    service: 'portal',
    id: id,
    message: 'Data fetched successfully',
    timestamp: new Date().toISOString()
  });
}
