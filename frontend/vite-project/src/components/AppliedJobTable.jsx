import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector(store => store.job);

  return (
    <div>
      <Table>
        <TableCaption>A list of your applied jobs</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Job Role</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className='text-right'>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {
            !allAppliedJobs || allAppliedJobs.length <= 0 ? (
              <TableRow>
                <TableCell colSpan={4}>
                  You have not applied any job yet.
                </TableCell>
              </TableRow>
            ) : (
              allAppliedJobs.map((appliedJob) => (
                <TableRow key={appliedJob?._id}>
                  <TableCell>{appliedJob?.createdAt?.split("T")[0]}</TableCell>
                  <TableCell>{appliedJob?.job?.title}</TableCell>
                  <TableCell>{appliedJob?.job?.company?.name}</TableCell>
                  <TableCell className='text-right'>
                    <Badge
                      className={
                        appliedJob?.status === "accepted"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : appliedJob?.status === "rejected"
                            ? "bg-red-100 text-red-700 hover:bg-red-100"
                            : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                      }
                    >
                      {appliedJob?.status}
                    </Badge>

                  </TableCell>
                </TableRow>
              ))
            )
          }
        </TableBody>

      </Table>
    </div>
  )
}

export default AppliedJobTable
