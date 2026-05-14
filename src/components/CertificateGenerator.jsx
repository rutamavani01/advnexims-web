import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Download, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

function CertificateGenerator() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedCertificate, setGeneratedCertificate] = useState(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const generateCertificateId = () => {
    return `ADVN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const certificateId = generateCertificateId();
      const certificateData = {
        ...data,
        certificate_id: certificateId
      };
      
      const record = await pb.collection('certificates').create(certificateData, { $autoCancel: false });
      setGeneratedCertificate(record);
      toast.success('Certificate generated successfully');
      reset();
    } catch (error) {
      toast.error('Failed to generate certificate. Please try again.');
      console.error('Certificate error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const downloadCertificate = () => {
    toast('Certificate download will be implemented with PDF generation');
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-card p-8 rounded-2xl border border-border">
        <div className="text-center mb-6">
          <Award className="h-12 w-12 text-primary mx-auto mb-3" />
          <h3 className="text-2xl font-semibold">Generate Course Certificate</h3>
          <p className="text-muted-foreground mt-2">Fill in the details to create your certificate</p>
        </div>

        <div>
          <Label htmlFor="student_name">Student Name</Label>
          <Input
            id="student_name"
            type="text"
            {...register('student_name', { required: 'Student name is required' })}
            className="mt-1.5 text-foreground"
            placeholder="Enter student's full name"
          />
          {errors.student_name && (
            <p className="text-sm text-destructive mt-1">{errors.student_name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="course_name">Course Name</Label>
          <Input
            id="course_name"
            type="text"
            {...register('course_name', { required: 'Course name is required' })}
            className="mt-1.5 text-foreground"
            placeholder="e.g., Beginner to Advanced Import Export Course"
          />
          {errors.course_name && (
            <p className="text-sm text-destructive mt-1">{errors.course_name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="completion_date">Completion Date</Label>
          <Input
            id="completion_date"
            type="date"
            {...register('completion_date', { required: 'Completion date is required' })}
            className="mt-1.5 text-foreground"
          />
          {errors.completion_date && (
            <p className="text-sm text-destructive mt-1">{errors.completion_date.message}</p>
          )}
        </div>

        <Button 
          type="submit" 
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Award className="mr-2 h-4 w-4" />
              Generate Certificate
            </>
          )}
        </Button>
      </form>

      {generatedCertificate && (
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-2xl border-2 border-primary/20">
          <div className="text-center space-y-6">
            <div className="inline-block p-4 bg-background rounded-full">
              <Award className="h-16 w-16 text-primary" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-2">Certificate of Completion</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wide font-medium">
                ADVN EXIMS
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-lg">This is to certify that</p>
              <p className="text-3xl font-bold text-primary">{generatedCertificate.student_name}</p>
              <p className="text-lg">has successfully completed</p>
              <p className="text-xl font-semibold">{generatedCertificate.course_name}</p>
            </div>

            <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
              <div>
                <p className="font-medium">Completion Date</p>
                <p>{new Date(generatedCertificate.completion_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <div>
                <p className="font-medium">Certificate ID</p>
                <p className="font-mono">{generatedCertificate.certificate_id}</p>
              </div>
            </div>

            <Button onClick={downloadCertificate} className="mt-6">
              <Download className="mr-2 h-4 w-4" />
              Download Certificate
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CertificateGenerator;