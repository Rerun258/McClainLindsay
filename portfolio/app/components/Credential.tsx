type CredentialProps = {
  name: string;
  detail: string;
};

export default function Credential({ name, detail }: CredentialProps) {
  return (
    <li>
      <p className="font-medium text-white">{name}</p>
      <p className="text-sm text-muted">{detail}</p>
    </li>
  );
}