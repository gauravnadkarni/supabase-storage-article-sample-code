import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AddBucketForm({
  onSubmit,
  onReset,
  isSubmitting,
  isPublic,
  setIsPublic,
  bucketName,
  setBucketName,
  mimeTypes,
  setMimeTypes,
}: {
  onSubmit: () => void;
  onReset: () => void;
  isSubmitting: boolean;
  isPublic: boolean;
  setIsPublic: (value: boolean) => void;
  bucketName: string;
  setBucketName: (value: string) => void;
  mimeTypes: {
    image: boolean;
    pdf: boolean;
    text: boolean;
  };
  setMimeTypes: (value: {
    image: boolean;
    pdf: boolean;
    text: boolean;
  }) => void;
}) {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="bucket-name">Bucket Name</FieldLabel>
        <Input
          id="bucket-name"
          placeholder="Name of the bucket"
          required
          onChange={(e) => setBucketName(e.target.value)}
          value={bucketName}
        />
      </Field>
      <Field>
        <div className="flex items-center gap-3">
          <Checkbox
            id="public"
            checked={isPublic}
            onCheckedChange={(value) => setIsPublic(value as boolean)}
          />
          <Label htmlFor="public">Is Public?</Label>
        </div>
      </Field>
      <Field>
        <div className="flex items-center gap-3">
          <Checkbox
            id="forImage"
            checked={mimeTypes.image}
            onCheckedChange={(value) => {
              setMimeTypes({
                ...mimeTypes,
                image: value as boolean,
              });
            }}
          />
          <Label htmlFor="forImage">Image</Label>
          <Checkbox
            id="forPdf"
            checked={mimeTypes.pdf}
            onCheckedChange={(value) => {
              setMimeTypes({
                ...mimeTypes,
                pdf: value as boolean,
              });
            }}
          />
          <Label htmlFor="forPdf">PDF</Label>
          <Checkbox
            id="forText"
            checked={mimeTypes.text}
            onCheckedChange={(value) => {
              setMimeTypes({
                ...mimeTypes,
                text: value as boolean,
              });
            }}
          />
          <Label htmlFor="forText">Text</Label>
        </div>
      </Field>
      <Field orientation="responsive">
        <Button type="button" onClick={onSubmit} disabled={isSubmitting}>
          Add Bucket
        </Button>
        <Button type="button" variant="outline" onClick={onReset}>
          Reset
        </Button>
      </Field>
    </FieldGroup>
  );
}
