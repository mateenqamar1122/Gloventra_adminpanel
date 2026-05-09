import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Upload, X, Plus, Trash2 } from 'lucide-react';
import { useCreateGig } from '../hooks/useGigs';
import { GigPackage } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const steps = [
  { number: 1, title: 'Overview', description: 'Basic information' },
  { number: 2, title: 'Pricing', description: 'Set your packages' },
  { number: 3, title: 'Gallery', description: 'Upload media' },
  { number: 4, title: 'Requirements', description: 'Buyer requirements' },
];

const CreateGig: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { step, gigData, updateGigData, nextStep, prevStep, goToStep, isStepValid, categories } = useCreateGig();
  const [tagInput, setTagInput] = useState('');
  const [requirementInput, setRequirementInput] = useState('');

  const handleAddTag = () => {
    if (tagInput.trim() && gigData.tags.length < 5) {
      updateGigData('tags', [...gigData.tags, tagInput.trim().toLowerCase()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (index: number) => {
    updateGigData('tags', gigData.tags.filter((_, i) => i !== index));
  };

  const handleAddRequirement = () => {
    if (requirementInput.trim()) {
      updateGigData('requirements', [...gigData.requirements, requirementInput.trim()]);
      setRequirementInput('');
    }
  };

  const handleRemoveRequirement = (index: number) => {
    updateGigData('requirements', gigData.requirements.filter((_, i) => i !== index));
  };

  const updatePackage = (name: string, field: keyof GigPackage, value: any) => {
    const updatedPackages = gigData.packages.map((pkg) =>
      pkg.name === name ? { ...pkg, [field]: value } : pkg
    );
    updateGigData('packages', updatedPackages);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
      updateGigData('images', [...gigData.images, ...newImages].slice(0, 5));
    }
  };

  const handleRemoveImage = (index: number) => {
    updateGigData('images', gigData.images.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    toast({
      title: 'Gig Created!',
      description: 'Your gig has been submitted for review.',
    });
    navigate('/freelance');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">Create a New Gig</h1>
            <Button variant="ghost" onClick={() => navigate('/freelance')}>
              Cancel
            </Button>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((s, index) => (
              <React.Fragment key={s.number}>
                <button
                  onClick={() => goToStep(s.number)}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all',
                      step === s.number
                        ? 'bg-primary text-primary-foreground'
                        : step > s.number
                        ? 'bg-green-500 text-white'
                        : 'bg-muted text-muted-foreground group-hover:bg-muted-foreground/20'
                    )}
                  >
                    {step > s.number ? <Check className="h-5 w-5" /> : s.number}
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className={cn('text-sm font-medium', step >= s.number ? 'text-foreground' : 'text-muted-foreground')}>
                      {s.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{s.description}</p>
                  </div>
                </button>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'flex-1 h-1 mx-4 rounded',
                      step > s.number ? 'bg-green-500' : 'bg-muted'
                    )}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Step 1: Overview */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <Label htmlFor="title" className="text-base">Gig Title</Label>
                <p className="text-sm text-muted-foreground mb-2">
                  As your gig storefront, your title is the most important place to include keywords.
                </p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    I will
                  </span>
                  <Input
                    id="title"
                    value={gigData.title}
                    onChange={(e) => updateGigData('title', e.target.value)}
                    placeholder="deliver something amazing..."
                    className="pl-14"
                    maxLength={80}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1 text-right">
                  {gigData.title.length}/80
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={gigData.category}
                    onValueChange={(value) => updateGigData('category', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="subcategory">Subcategory</Label>
                  <Input
                    id="subcategory"
                    value={gigData.subcategory}
                    onChange={(e) => updateGigData('subcategory', e.target.value)}
                    placeholder="e.g., Frontend Development"
                  />
                </div>
              </div>

              <div>
                <Label>Tags (up to 5)</Label>
                <p className="text-sm text-muted-foreground mb-2">
                  Add keywords that buyers might search for
                </p>
                <div className="flex gap-2 mb-3">
                  <Input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Add a tag..."
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  />
                  <Button type="button" variant="secondary" onClick={handleAddTag}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {gigData.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="pr-1">
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(index)}
                        className="ml-2 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={gigData.description}
                  onChange={(e) => updateGigData('description', e.target.value)}
                  placeholder="Describe your gig in detail..."
                  rows={6}
                />
              </div>
            </div>
          )}

          {/* Step 2: Pricing */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-1">Scope & Pricing</h2>
                <p className="text-muted-foreground text-sm">
                  Define your packages. All packages are required.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {gigData.packages.map((pkg) => (
                  <div
                    key={pkg.name}
                    className={cn(
                      'border border-border rounded-xl p-5 space-y-4',
                      pkg.name === 'standard' && 'border-primary bg-primary/5'
                    )}
                  >
                    <div className="text-center pb-3 border-b border-border">
                      <h3 className="font-semibold capitalize">{pkg.name}</h3>
                      {pkg.name === 'standard' && (
                        <span className="text-xs text-primary">Recommended</span>
                      )}
                    </div>

                    <div>
                      <Label>Package Name</Label>
                      <Input
                        value={pkg.title}
                        onChange={(e) => updatePackage(pkg.name, 'title', e.target.value)}
                        placeholder="e.g., Basic Package"
                      />
                    </div>

                    <div>
                      <Label>Description</Label>
                      <Input
                        value={pkg.description}
                        onChange={(e) => updatePackage(pkg.name, 'description', e.target.value)}
                        placeholder="Brief description"
                      />
                    </div>

                    <div>
                      <Label>Price ($)</Label>
                      <Input
                        type="number"
                        min={5}
                        value={pkg.price || ''}
                        onChange={(e) => updatePackage(pkg.name, 'price', parseInt(e.target.value) || 0)}
                        placeholder="50"
                      />
                    </div>

                    <div>
                      <Label>Delivery (days)</Label>
                      <Input
                        type="number"
                        min={1}
                        value={pkg.deliveryDays || ''}
                        onChange={(e) => updatePackage(pkg.name, 'deliveryDays', parseInt(e.target.value) || 1)}
                        placeholder="3"
                      />
                    </div>

                    <div>
                      <Label>Revisions</Label>
                      <Select
                        value={pkg.revisions.toString()}
                        onValueChange={(value) => updatePackage(pkg.name, 'revisions', parseInt(value))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <SelectItem key={n} value={n.toString()}>
                              {n} revision{n > 1 ? 's' : ''}
                            </SelectItem>
                          ))}
                          <SelectItem value="-1">Unlimited</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Gallery */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-1">Gallery</h2>
                <p className="text-muted-foreground text-sm">
                  Add images to showcase your work. You can upload up to 5 images.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {gigData.images.map((image, index) => (
                  <div key={index} className="relative aspect-video rounded-lg overflow-hidden group">
                    <img src={image} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                    <button
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}

                {gigData.images.length < 5 && (
                  <label className="aspect-video border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors">
                    <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                    <span className="text-sm text-muted-foreground">Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <p className="text-xs text-muted-foreground">
                Recommended: 1280x720px or higher. Max 5MB per image.
              </p>
            </div>
          )}

          {/* Step 4: Requirements */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-1">Buyer Requirements</h2>
                <p className="text-muted-foreground text-sm">
                  Add questions or requirements you need from buyers before starting.
                </p>
              </div>

              <div className="flex gap-2">
                <Input
                  value={requirementInput}
                  onChange={(e) => setRequirementInput(e.target.value)}
                  placeholder="e.g., Please provide your brand colors"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement())}
                />
                <Button type="button" onClick={handleAddRequirement}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-3">
                {gigData.requirements.map((req, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg"
                  >
                    <span className="flex-1">{req}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveRequirement(index)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {gigData.requirements.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No requirements added yet. Add at least one requirement.
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={step === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back
            </Button>

            {step < 4 ? (
              <Button onClick={nextStep}>
                Continue
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                Publish Gig
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateGig;
